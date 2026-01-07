import React, { useEffect, useState } from 'react';
import { Table, Button, Badge, Image, Form, InputGroup, Spinner } from 'react-bootstrap';
import { Search, UserMinus, ShieldCheck, MoreVertical, Mail } from 'lucide-react';
import axios from 'axios';

const AdminUserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const brownColor = '#8B4513';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
      <Spinner animation="border" style={{ color: brownColor }} />
    </div>
  );

  const handleToggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    if (window.confirm(`Change user role to ${newRole}?`)) {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:8080/api/admin/users/${userId}/role?role=${newRole}`, 
                { role: newRole },
                { headers: { Authorization: `Bearer ${token}` }}
            );
            // Refresh local state
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        } catch (err) {
            alert("Action failed: " + err.message);
        }
    }
};

const handleDeleteUser = async (userId) => {
    if (window.confirm("PERMANENTLY delete this user? All their data will be lost.")) {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:8080/api/admin/users/${userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.filter(u => u.id !== userId));
        } catch (err) {
            alert("Delete failed.");
        }
    }
};

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">User Management</h4>
        <InputGroup style={{ maxWidth: '300px' }}>
          <InputGroup.Text className="bg-white border-end-0">
            <Search size={18} className="text-muted" />
          </InputGroup.Text>
          <Form.Control
            placeholder="Search users..."
            className="border-start-0"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </div>

      <Table responsive hover borderless className="align-middle shadow-sm rounded overflow-hidden">
        <thead style={{ backgroundColor: '#fdf8f5' }}>
          <tr>
            <th className="py-3 ps-4">User</th>
            <th className="py-3">Role</th>
            <th className="py-3">Email</th>
            <th className="py-3">Karma</th>
            <th className="py-3 text-end pe-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id} className="border-bottom">
              <td className="ps-4 py-3">
                <div className="d-flex align-items-center gap-3">
                  <Image 
                    src={u.avatarUrl ? `http://localhost:8080${u.avatarUrl}` : '/default-avatar.png'} 
                    roundedCircle 
                    width={40} height={40}
                    className="border border-2"
                    style={{ borderColor: brownColor }}
                  />
                  <div>
                    <div className="fw-bold text-dark">{u.username}</div>
                    <small className="text-muted">ID: #{u.id}</small>
                  </div>
                </div>
              </td>
              <td>
                <Badge 
                  bg={u.role === 'ADMIN' ? 'danger' : 'secondary'} 
                  className="px-3 py-2 rounded-pill shadow-sm"
                  style={u.role === 'ADMIN' ? {} : { backgroundColor: '#A0522D' }}
                >
                  {u.role === 'ADMIN' ? 'Administrator' : 'Standard User'}
                </Badge>
              </td>
              <td className="text-muted small">
                <Mail size={14} className="me-1" /> {u.email}
              </td>
              <td className="fw-bold text-brown" style={{ color: brownColor }}>
                {u.karma?.toLocaleString() || 0}
              </td>
              <td className="text-end pe-4">
                <div className="d-flex justify-content-end gap-2">
                  <Button variant="outline-success" size="sm" title="Promote User" onClick={() => handleToggleRole(u.id, u.role)}>
                    <ShieldCheck size={16} />
                  </Button>
                  <Button variant="outline-danger" size="sm" title="Deactivate Account" onClick={() => handleDeleteUser(u.id)}>
                    <UserMinus size={16} />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {filteredUsers.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No users found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default AdminUserList;