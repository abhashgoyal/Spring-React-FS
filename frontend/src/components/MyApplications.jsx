import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { jobService } from '../services/api'

const MyApplications = () => {
  const [applications, setApplications] = useState([])
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    loadApplications()
  }, [isAuthenticated, navigate])

  const loadApplications = async () => {
    try {
      const response = await jobService.getUserApplications(currentUser.id)
      if (response.data.success) {
        setApplications(response.data.data)
      }
    } catch (error) {
      console.error('Error loading applications:', error)
    }
  }

  const handleWithdraw = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        await jobService.withdrawApplication(applicationId, currentUser.id)
        loadApplications()
      } catch (error) {
        console.error('Error withdrawing application:', error)
      }
    }
  }

  const getStatusClass = (status) => {
    const classes = {
      PENDING: 'bg-warning',
      REVIEWING: 'bg-info',
      ACCEPTED: 'bg-success',
      REJECTED: 'bg-danger',
      WITHDRAWN: 'bg-secondary'
    }
    return classes[status] || 'bg-secondary'
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>My Job Applications</h4>
        </div>
        <div className="card-body">
          {applications.length === 0 ? (
            <div className="text-center py-5">
              <p>No applications yet</p>
            </div>
          ) : (
            applications.map((app) => (
              <div key={app.id} className="card mb-3">
                <div className="card-body">
                  <h6>Application #{app.id}</h6>
                  <p>Job ID: {app.jobId}</p>
                  <p>
                    Status:{' '}
                    <span className={`badge ${getStatusClass(app.status)}`}>{app.status}</span>
                  </p>
                  <p className="text-muted">Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                  {app.status === 'PENDING' && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleWithdraw(app.id)}
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default MyApplications

