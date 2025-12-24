import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

export const userService = {
  register: (data) => axios.post(`${API_BASE_URL}/users/register`, data),
  login: (data) => axios.post(`${API_BASE_URL}/users/login`, data),
  getProfile: (userId) => axios.get(`${API_BASE_URL}/users/profile/${userId}`),
  updateProfile: (userId, data) => axios.put(`${API_BASE_URL}/users/profile/${userId}`, data),
  getAllUsers: () => axios.get(`${API_BASE_URL}/users`)
}

export const contentService = {
  createPost: (data) => axios.post(`${API_BASE_URL}/content/posts`, data),
  createArticle: (data) => axios.post(`${API_BASE_URL}/content/articles`, data),
  getRecentPosts: (page = 0, size = 10) => 
    axios.get(`${API_BASE_URL}/content/posts/recent?page=${page}&size=${size}`),
  getPopularPosts: (page = 0, size = 10) => 
    axios.get(`${API_BASE_URL}/content/posts/popular?page=${page}&size=${size}`),
  getUserPosts: (userId) => axios.get(`${API_BASE_URL}/content/posts/user/${userId}`),
  engage: (data) => axios.post(`${API_BASE_URL}/content/engage`, data)
}

export const networkService = {
  sendConnectionRequest: (data) => axios.post(`${API_BASE_URL}/network/connections`, data),
  getConnections: (userId) => axios.get(`${API_BASE_URL}/network/connections/${userId}`),
  acceptConnection: (connectionId, userId) => 
    axios.put(`${API_BASE_URL}/network/connections/${connectionId}/accept?userId=${userId}`),
  followUser: (data) => axios.post(`${API_BASE_URL}/network/follow`, data)
}

export const jobService = {
  getAllJobs: () => axios.get(`${API_BASE_URL}/recruitment/jobs`),
  getJob: (jobId) => axios.get(`${API_BASE_URL}/recruitment/jobs/${jobId}`),
  searchJobs: (filters) => {
    const params = new URLSearchParams()
    if (filters.category) params.append('category', filters.category)
    if (filters.location) params.append('location', filters.location)
    if (filters.jobType) params.append('jobType', filters.jobType)
    return axios.get(`${API_BASE_URL}/recruitment/jobs/search?${params}`)
  },
  applyForJob: (data) => axios.post(`${API_BASE_URL}/recruitment/applications`, data),
  getUserApplications: (userId) => axios.get(`${API_BASE_URL}/recruitment/applications/user/${userId}`),
  withdrawApplication: (applicationId, userId) => 
    axios.put(`${API_BASE_URL}/recruitment/applications/${applicationId}/withdraw?userId=${userId}`)
}

