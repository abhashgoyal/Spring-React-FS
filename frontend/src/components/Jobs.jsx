import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { jobService } from '../services/api'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    jobType: ''
  })

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const response = await jobService.getAllJobs()
      if (response.data.success) {
        setJobs(response.data.data)
      }
    } catch (error) {
      console.error('Error loading jobs:', error)
    }
  }

  const handleSearch = async () => {
    try {
      const response = await jobService.searchJobs(filters)
      if (response.data.success) {
        setJobs(response.data.data)
      }
    } catch (error) {
      console.error('Error searching jobs:', error)
    }
  }

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-3">
          <div className="card">
            <div className="card-header">
              <h6>Filters</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Job Type</label>
                <select
                  className="form-select"
                  name="jobType"
                  value={filters.jobType}
                  onChange={handleFilterChange}
                >
                  <option value="">All</option>
                  <option value="FULL_TIME">Full Time</option>
                  <option value="PART_TIME">Part Time</option>
                  <option value="CONTRACT">Contract</option>
                  <option value="INTERNSHIP">Internship</option>
                </select>
              </div>
              <button className="btn btn-primary w-100" onClick={handleSearch}>
                Search
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-9">
          {jobs.map((job) => (
            <div key={job.id} className="card mb-3">
              <div className="card-body">
                <h5>
                  <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                </h5>
                <p className="text-muted">
                  {job.company} | {job.location}
                </p>
                <p>{job.description?.substring(0, 200)}...</p>
                <div className="d-flex justify-content-between">
                  <span className="badge bg-primary">{job.category}</span>
                  <span className="badge bg-secondary">{job.jobType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Jobs

