import React, { useEffect, useState } from 'react';

import { Table, Button, Badge, Image } from 'react-bootstrap';

import { Trash2, Lock, Star, ExternalLink, MessageCircle } from 'lucide-react';

import axios from 'axios';

import { Unlock } from 'lucide-react';



const AdminPostList = () => {

    const [posts, setPosts] = useState([]);

    const brownColor = '#8B4513';



    useEffect(() => {

        const fetchPosts = async () => {

            const token = localStorage.getItem('token');

            const res = await axios.get('http://localhost:8080/api/admin/users/posts', {

                headers: { Authorization: `Bearer ${token}` }

            });

            setPosts(res.data);

        };

        fetchPosts();

    }, []);



    // const handleToggleLock = async (postId, currentLockedStatus) => {

    //     try {

    //         const token = localStorage.getItem('token');

    //         await axios.patch(`http://localhost:8080/api/posts/${postId}/lock`,

    //             { isLocked: !currentLockedStatus },

    //             { headers: { Authorization: `Bearer ${token}` } }

    //         );

    //         setPosts(posts.map(p => p.id === postId ? { ...p, isLocked: !currentLockedStatus } : p));

    //     } catch (err) {

    //         alert("Could not lock post.");

    //     }

    // };

    const handleToggleLock = async (postId) => {
    try {
        const token = localStorage.getItem('token');
        const res = await axios.patch(`http://localhost:8080/api/posts/${postId}/lock`, 
            {}, 
            { headers: { Authorization: `Bearer ${token}` } }
        );
        
        // res.data will be "LOCKED" or "ACTIVE"
        const newStatus = res.data; 
        
        setPosts(posts.map(p => 
            p.id === postId ? { ...p, status: newStatus } : p
        ));
    } catch (err) {
        alert("Failed to toggle lock. Check backend logs.");
    }
};



    const handleDeletePost = async (postId) => {

        if (window.confirm("Remove this post from the platform?")) {

            try {

                const token = localStorage.getItem('token');

                await axios.delete(`http://localhost:8080/api/posts/${postId}`, {

                    headers: { Authorization: `Bearer ${token}` }

                });

                setPosts(posts.filter(p => p.id !== postId));

            } catch (err) {

                alert("Moderation action failed.");

            }

        }

    };



    return (

        <div>

            <h4 className="fw-bold mb-4">Content Moderation</h4>

            <Table hover responsive align="middle" borderless className="shadow-sm rounded">

                <thead style={{ backgroundColor: '#fdf8f5' }}>

                    <tr>

                        <th>Post Detail</th>

                        <th>Author</th>

                        <th>Community</th>

                        <th>Status</th>

                        <th>Stats</th>

                        <th className="text-end">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {posts.map(post => (

                        <tr key={post.id} className="border-bottom">

                            <td style={{ maxWidth: '300px' }}>

                                <div className="fw-bold text-truncate">{post.title}</div>

                                <small className="text-muted">{post.content?.substring(0, 50)}...</small>

                            </td>

                            <td>u/{post.user?.username}</td>

                            <td><Badge bg="secondary" style={{ backgroundColor: brownColor }}>c/{post.community?.name}</Badge></td>

                            <td>
                                {post.status === 'LOCKED' && (
                                    <Badge bg="warning" text="dark" className="d-flex align-items-center gap-1 w-fit">
                                        <Lock size={10} /> Locked
                                    </Badge>
                                )}
                                {post.status === 'ACTIVE' && (
                                    <Badge bg="success" className="w-fit" style={{ fontSize: '0.75rem' }}>
                                        Active
                                    </Badge>
                                )}
                            </td>
                            <td className="small text-muted">

                                <div className="d-flex align-items-center gap-2">

                                    <span>👍 {post.upvotes}</span>

                                    <span>💬 {post.comments?.length || 0}</span>

                                </div>

                            </td>

                            <td className="text-end">

                                <Button variant="outline-primary" size="sm" className="me-1" title="View Post">

                                    <ExternalLink size={14} />

                                </Button>

                                <Button

                                    variant={post.status === 'LOCKED' ? "warning" : "outline-warning"}

                                    className="d-flex align-items-center gap-2"

                                    onClick={() => handleToggleLock(post.id)}

                                    title={post.status === 'LOCKED' ? "Unlock Post" : "Lock Post"}

                                >

                                    {post.status === 'LOCKED' ? (

                                        <>

                                            <Lock size={14} fill="currentColor" />

                                            <span>Locked</span>

                                        </>

                                    ) : (

                                        <>

                                            <Unlock size={14} />

                                            <span>Lock</span>

                                        </>

                                    )}

                                </Button>

                                <Button variant="outline-danger" size="sm" title="Delete Post" onClick={() => handleDeletePost(post.id)}>

                                    <Trash2 size={14} />

                                </Button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </Table>

        </div>

    );

};

export default AdminPostList;