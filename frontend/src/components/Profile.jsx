import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { userService } from '../services/api'

const Profile = () => {
  const { id } = useParams()
  const [profile, setProfile] = useState({})
  const [editMode, setEditMode] = useState(false)
  const [editData, setEditData] = useState({})

  useEffect(() => {
    loadProfile(id)
  }, [id])

  const loadProfile = async (userId) => {
    try {
      const response = await userService.getProfile(userId)
      if (response.data.success) {
        setProfile(response.data.data)
        setEditData(response.data.data)
      }
    } catch (error) {
      console.error('Error loading profile:', error)
    }
  }

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const updateProfile = async (e) => {
    e.preventDefault()
    try {
      const response = await userService.updateProfile(profile.id, editData)
      if (response.data.success) {
        setProfile(response.data.data)
        setEditMode(false)
      }
    } catch (error) {
      console.error('Error updating profile:', error)
    }
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-body">
          <div className="row">
            <div className="col-md-3 text-center">
              <img
                src={profile.profilePhotoUrl || 'https://via.placeholder.com/150'}
                className="img-fluid rounded-circle mb-3"
                alt="Profile"
              />
            </div>
            <div className="col-md-9">
              <h2>
                {profile.firstName} {profile.lastName}
              </h2>
              <p className="text-muted">{profile.headline}</p>
              <p>
                {profile.jobTitle} | {profile.location}
              </p>
              <button className="btn btn-primary" onClick={() => setEditMode(!editMode)}>
                Edit Profile
              </button>
            </div>
          </div>
          {editMode && (
            <div className="mt-4">
              <h4>Edit Profile</h4>
              <form onSubmit={updateProfile}>
                <div className="mb-3">
                  <label className="form-label">Headline</label>
                  <input
                    type="text"
                    className="form-control"
                    name="headline"
                    value={editData.headline || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    name="jobTitle"
                    value={editData.jobTitle || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    name="location"
                    value={editData.location || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Summary</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    name="summary"
                    value={editData.summary || ''}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </form>
            </div>
          )}
          <div className="mt-4">
            <h5>Summary</h5>
            <p>{profile.summary}</p>
            <h5>Education</h5>
            <p>{profile.education}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

