import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/jobs',
});

export const getJobs = () => API.get('/');
export const createJob = (job) => API.post('/', job);
export const updateJob = (id, job) => API.put(`/${id}`, job);
export const deleteJob = (id) => API.delete(`/${id}`);