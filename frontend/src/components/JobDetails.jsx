import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { jobService } from '../services/api'

const JobDetails = () => {
  const { id } = useParams()
  const [job, setJob] = useState({})
  const [application, setApplication] = useState({
    resumeUrl: '',
    coverLetter: ''
  })
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    loadJob(id)
  }, [id, isAuthenticated, navigate])

  const loadJob = async (jobId) => {
    try {
      const response = await jobService.getJob(jobId)
      if (response.data.success) {
        setJob(response.data.data)
      }
    } catch (error) {
      console.error('Error loading job:', error)
    }
  }

  const handleChange = (e) => {
    setApplication({ ...application, [e.target.name]: e.target.value })
  }

  const handleApply = async (e) => {
    e.preventDefault()
    try {
      const response = await jobService.applyForJob({
        jobId: job.id,
        userId: currentUser.id,
        ...application
      })
      if (response.data.success) {
        setSuccessMessage('Successfully added')
        setErrorMessage('')
      }
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Failed to apply')
      setSuccessMessage('')
    }
  }

  if (!isAuthenticated || !job.id) return null

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-body">
          <h2>{job.title}</h2>
          <p className="text-muted">
            {job.company} | {job.location}
          </p>
          <div className="mb-3">
            <span className="badge bg-primary me-2">{job.category}</span>
            <span className="badge bg-secondary">{job.jobType}</span>
          </div>
          <div className="mb-4">
            <h5>Description</h5>
            <p>{job.description}</p>
          </div>
          {job.requirements && (
            <div className="mb-4">
              <h5>Requirements</h5>
              <p>{job.requirements}</p>
            </div>
          )}
          {job.salaryRange && (
            <div className="mb-4">
              <h5>Salary Range</h5>
              <p>{job.salaryRange}</p>
            </div>
          )}
          <div className="card">
            <div className="card-header">
              <h5>Apply for this job</h5>
            </div>
            <div className="card-body">
              {successMessage && <div className="alert alert-success">{successMessage}</div>}
              {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
              <form onSubmit={handleApply}>
                <div className="mb-3">
                  <label className="form-label">Resume URL</label>
                  <input
                    type="url"
                    className="form-control"
                    name="resumeUrl"
                    value={application.resumeUrl}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Cover Letter</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    name="coverLetter"
                    value={application.coverLetter}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Apply
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default JobDetails

