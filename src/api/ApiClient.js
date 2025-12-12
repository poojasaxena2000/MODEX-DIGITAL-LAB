import axios from 'axios'


const API = axios.create({
baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api',
timeout: 10000,
})


const ApiClient = {
getShows: () => API.get('/shows'),
createShow: (payload) => API.post('/shows', payload),
bookSeats: (id, payload) => API.post(`/shows/${id}/book`, payload),
getShow: (id) => API.get(`/shows/${id}`),
}


export default ApiClient