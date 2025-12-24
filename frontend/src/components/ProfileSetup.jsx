import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { userService } from '../services/api'

const ProfileSetup = () => {
  const [profileData, setProfileData] = useState({
    profilePhotoUrl: '',
    headline: '',
    jobTitle: '',
    location: '',
    summary: '',
    education: ''
  })
  const [successMessage, setSuccessMessage] = useState('')
  const { currentUser, updateUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await userService.updateProfile(currentUser.id, profileData)
      if (response.data.success) {
        setSuccessMessage('Profile updated successfully!')
        updateUser(response.data.data)
        setTimeout(() => {
          navigate('/home')
        }, 1500)
      }
    } catch (error) {
      console.error('Error updating profile:', error)
    }
  }

  const handleSkip = () => {
    navigate('/home')
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h4>Complete Your Profile</h4>
            </div>
            <div className="card-body">
              {successMessage && <div className="alert alert-success">{successMessage}</div>}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Profile Photo URL</label>
                  <input
                    type="url"
                    className="form-control"
                    name="profilePhotoUrl"
                    value={profileData.profilePhotoUrl}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Headline</label>
                  <input
                    type="text"
                    className="form-control"
                    name="headline"
                    value={profileData.headline}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="jobTitle"
                    value={profileData.jobTitle}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={profileData.location}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Summary</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    name="summary"
                    value={profileData.summary}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Education</label>
                  <input
                    type="text"
                    className="form-control"
                    name="education"
                    value={profileData.education}
                    onChange={handleChange}
                  />
                </div>
                <div className="d-flex justify-content-between">
                  <button type="button" className="btn btn-outline-secondary" onClick={handleSkip}>
                    Skip for now
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileSetup

