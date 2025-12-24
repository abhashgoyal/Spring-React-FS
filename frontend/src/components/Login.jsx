import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [errorMessage, setErrorMessage] = useState('')
  const [lockoutMessage, setLockoutMessage] = useState('')
  const [lockoutSeconds, setLockoutSeconds] = useState(0)
  const [loading, setLoading] = useState(false)
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (lockoutSeconds > 0) {
      const timer = setInterval(() => {
        setLockoutSeconds(prev => {
          if (prev <= 1) {
            setLockoutMessage('')
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [lockoutSeconds])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')
    setLockoutMessage('')

    try {
      const response = await login(credentials)
      if (response.success) {
        const user = response.data
        if (!user.profileSetupComplete) {
          navigate('/profile-setup')
        } else {
          navigate('/home')
        }
      }
    } catch (error) {
      const message = error.message || error.response?.data?.message || 'Invalid credentials'
      if (message.includes('locked')) {
        setLockoutMessage(message)
        const match = message.match(/(\d+) seconds/)
        if (match) {
          setLockoutSeconds(parseInt(match[1]))
        }
      } else {
        setErrorMessage(message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card">
            <div className="card-body p-4">
              <h2 className="card-title text-center mb-4">Sign in</h2>
              {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
              {lockoutMessage && (
                <div className="alert alert-warning">
                  {lockoutMessage}
                  {lockoutSeconds > 0 && (
                    <div className="mt-2">
                      <small>Please try again in {lockoutSeconds} seconds</small>
                    </div>
                  )}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={credentials.email}
                    onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading && <span className="spinner-border spinner-border-sm me-2"></span>}
                  Sign in
                </button>
              </form>
              <div className="text-center mt-3">
                <p>Don't have an account? <Link to="/register">Sign up</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

