import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { contentService } from '../services/api'

const CreatePost = () => {
  const [post, setPost] = useState({
    content: '',
    isDraft: false
  })
  const [hashtagsInput, setHashtagsInput] = useState('')
  const [mentionsInput, setMentionsInput] = useState('')
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setPost({
      ...post,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const postData = {
      ...post,
      userId: currentUser.id
    }

    if (hashtagsInput) {
      postData.hashtags = hashtagsInput.split(',').map((h) => h.trim())
    }
    if (mentionsInput) {
      postData.mentions = mentionsInput.split(',').map((m) => parseInt(m.trim()))
    }

    try {
      const response = await contentService.createPost(postData)
      if (response.data.success) {
        navigate('/home')
      }
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>Create Post</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea
                className="form-control"
                rows="5"
                name="content"
                value={post.content}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <div className="mb-3">
              <label className="form-label">Hashtags (comma separated)</label>
              <input
                type="text"
                className="form-control"
                value={hashtagsInput}
                onChange={(e) => setHashtagsInput(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Mentions (user IDs, comma separated)</label>
              <input
                type="text"
                className="form-control"
                value={mentionsInput}
                onChange={(e) => setMentionsInput(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <input
                type="checkbox"
                name="isDraft"
                checked={post.isDraft}
                onChange={handleChange}
              />{' '}
              Save as draft
            </div>
            <button type="submit" className="btn btn-primary">
              Publish
            </button>
            <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/home')}>
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost

