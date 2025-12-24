import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { contentService } from '../services/api'

const CreateArticle = () => {
  const [article, setArticle] = useState({
    title: '',
    content: '',
    isDraft: false
  })
  const [hashtagsInput, setHashtagsInput] = useState('')
  const { currentUser, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setArticle({
      ...article,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const articleData = {
      ...article,
      userId: currentUser.id
    }

    if (hashtagsInput) {
      articleData.hashtags = hashtagsInput.split(',').map((h) => h.trim())
    }

    try {
      const response = await contentService.createArticle(articleData)
      if (response.data.success) {
        navigate('/home')
      }
    } catch (error) {
      console.error('Error creating article:', error)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h4>Write Article</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                name="title"
                value={article.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Content</label>
              <textarea
                className="form-control"
                rows="15"
                name="content"
                value={article.content}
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
              <input
                type="checkbox"
                name="isDraft"
                checked={article.isDraft}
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

export default CreateArticle

