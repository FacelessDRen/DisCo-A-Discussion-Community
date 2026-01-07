import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import Layout from './components/layout/Layout'
import { PageLoader } from './components/common/LoadingSpinner'
import CommunityForm from './components/communities/CommunityForm'
import CommunityList from './components/communities/CommunityList'
import CommunityDetail from './components/communities/CommunityDetail'
import AdminProtectedRoute from './admin/AdminProtectedRoute'
import AdminDashboardLayout from './admin/AdminDashboardLayout'
import AdminUserList from './admin/AdminUserList'
import AdminPostList from './admin/AdminPostList'
import PostDetail from './components/posts/PostDetail'

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home'))
const Feed = React.lazy(() => import('./pages/Feed'))
const Login = React.lazy(() => import('./pages/Login'))
const Register = React.lazy(() => import('./pages/Register'))
const Profile = React.lazy(() => import('./pages/Profile'))
const CommunityPage = React.lazy(() => import('./pages/CommunityPage'))
const PostPage = React.lazy(() => import('./pages/PostPage'))
const CreatePost = React.lazy(() => import('./components/posts/PostForm'))
const Search = React.lazy(() => import('./pages/Search'))
const Wallet = React.lazy(() => import('./pages/Wallet'))
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const Settings = React.lazy(() => import('./pages/Settings'))
const NotFound = React.lazy(() => import('./pages/NotFound'))

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <PageLoader />
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />
}

const GuestRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <PageLoader />
  }

  return !isAuthenticated ? children : <Navigate to="/feed" replace />
}

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        
        {/* Protected Routes with Layout */}
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/feed" element={<Feed />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/post/:id/edit" element={<CreatePost />} />
          <Route path="/user/:username" element={<Profile />} />
          <Route path="/create-community" element={<CommunityForm/>} />
          <Route path="/communities/:id" element={<CommunityDetail/>}  />
          <Route path='/communities' element={<CommunityList />}></Route>
          <Route path="/post/:postId" element={<PostPage />} />
          <Route path="/search" element={<Search />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/post/:postId" element={<PostDetail />} />
        </Route>

         <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboardLayout />}>
            {/* <Route index element={<AdminOverview />} /> */}
            <Route path="users" element={<AdminUserList />} />
            <Route path="posts" element={<AdminPostList />} />
          </Route>
        </Route>
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

export default App