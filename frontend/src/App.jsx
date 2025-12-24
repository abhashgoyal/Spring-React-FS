import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home'
import Profile from './components/Profile'
import ProfileSetup from './components/ProfileSetup'
import Connections from './components/Connections'
import Jobs from './components/Jobs'
import JobDetails from './components/JobDetails'
import MyApplications from './components/MyApplications'
import CreatePost from './components/CreatePost'
import CreateArticle from './components/CreateArticle'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/connections" element={<Connections />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/create-article" element={<CreateArticle />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App

