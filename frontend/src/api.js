import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

export const getProjects = () => api.get("/projects").then((res) => res.data);
export const createProject = (data) => api.post("/projects", data).then((res) => res.data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

export const getTasks = (params = {}) =>
  api.get("/tasks", { params }).then((res) => res.data);
export const createTask = (data) => api.post("/tasks", data).then((res) => res.data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data).then((res) => res.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export const getStats = () => api.get("/stats").then((res) => res.data);

export default api;
