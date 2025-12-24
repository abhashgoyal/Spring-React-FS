import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { contentService } from '../services/api'

const Home = () => {
  const [posts, setPosts] = useState([])
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    loadPosts()
  }, [isAuthenticated, navigate])

  const loadPosts = async () => {
    try {
      const response = await contentService.getRecentPosts(0, 10)
      if (response.data.success) {
        setPosts(response.data.data)
      }
    } catch (error) {
      console.error('Error loading posts:', error)
    }
  }

  const handleLike = async (postId) => {
    try {
      await contentService.engage({
        userId: currentUser.id,
        contentId: postId,
        type: 'LIKE',
        contentType: 'POST'
      })
      loadPosts()
    } catch (error) {
      console.error('Error liking post:', error)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8">
          <div className="card mb-3">
            <div className="card-body">
              <h5>Start a post</h5>
              <Link to="/create-post" className="btn btn-outline-primary btn-sm me-2">
                Create Post
              </Link>
              <Link to="/create-article" className="btn btn-outline-primary btn-sm">
                Write Article
              </Link>
            </div>
          </div>
          {posts.map((post) => (
            <div key={post.id} className="card mb-3">
              <div className="card-body">
                <h6>User ID: {post.userId}</h6>
                <p>{post.content}</p>
                <div className="d-flex justify-content-between">
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleLike(post.id)}
                  >
                    Like ({post.likes || 0})
                  </button>
                  <button className="btn btn-sm btn-outline-primary">
                    Comment ({post.comments || 0})
                  </button>
                  <button className="btn btn-sm btn-outline-primary">
                    Share ({post.shares || 0})
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h6>Recent Activity</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

