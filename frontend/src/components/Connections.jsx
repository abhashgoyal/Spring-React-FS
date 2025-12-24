import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { networkService } from '../services/api'

const Connections = () => {
  const [connections, setConnections] = useState([])
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    loadConnections()
  }, [isAuthenticated, navigate])

  const loadConnections = async () => {
    try {
      const response = await networkService.getConnections(currentUser.id)
      if (response.data.success) {
        setConnections(response.data.data)
      }
    } catch (error) {
      console.error('Error loading connections:', error)
    }
  }

  const handleAccept = async (connectionId) => {
    try {
      await networkService.acceptConnection(connectionId, currentUser.id)
      loadConnections()
    } catch (error) {
      console.error('Error accepting connection:', error)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>My Connections</h4>
        </div>
        <div className="card-body">
          {connections.length === 0 ? (
            <div className="text-center py-5">
              <p>No connections yet</p>
            </div>
          ) : (
            connections.map((connection) => (
              <div key={connection.id} className="card mb-2">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>User ID: {connection.connectedUserId}</h6>
                      <p className="text-muted mb-0">Status: {connection.status}</p>
                    </div>
                    {connection.status === 'PENDING' && (
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleAccept(connection.id)}
                      >
                        Accept
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Connections

