import axios from "axios";

const API = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const login = async (data) => {
  const response = await api.post("/users/login", data);
  return response.data;
};

export const signup = async (data) => {
  const response = await api.post("/users/signup", data);
  return response.data;
};

export const logout = async () => {
  await api.get("/users/logout");
};

export const getUser = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

export const createExam = async (data) => {
  const response = await api.post(`/exams`, data);
  return response.data;
};

export const getExams = async () => {
  const response = await api.get(`/exams`);
  return response.data;
};

export const createQuestion = async (examId, data) => {
  const response = await api.post(`/questions/${examId}`, data);
  return response.data;
};

export const getExamById = async (examId) => {
  const response = await api.get(`/exams/${examId}`);
  return response.data;
};

export const deleteQuestion = async (questionId) => {
  const response = await api.delete(`/questions/${questionId}`);
  return response.data;
};

export const startExam = async (examId) => {
  const res = await api.post(`/exam-session/${examId}/start`);
  return res.data;
};

export const getQuestions = async (sessionId) => {

  const res = await api.get(`/exam-session/${sessionId}/questions`);
  return res.data;
};

export const saveAnswer = async (sessionId, data) => {
  const res = await api.post(`/exam-session/${sessionId}/answer`, data);
  return res.data;
};

export const submitExam = async (sessionId) => {
  const res = await api.post(`/exam-session/${sessionId}/submit`);
  return res.data;
};

export const getResult = async (sessionId) => {
  const res = await api.get(`/exam-session/${sessionId}/result`);
  return res.data;
};

export const togglePublish = async (examId, is_published) => {
  const res = await api.patch(`/exams/${examId}/publish`, {
    is_published,
  });
  return res.data;
};

export const deleteExam = async (examId) => {
  const res = await api.delete(`/exams/${examId}`);
  return res.data;
};

export const sendFrameToBackend = async (data) => {
  const res = await api.post(`/violations/image`, data);
  return res.data;
};

export const getCandidateViolations = async (sessionId) => {
  const res = await api.get(`/admin/session/${sessionId}`);
  return res.data;
};

export const sendTabViolation = async (data) => {
  const res = await api.post(`/violations/tab`, data);
  return res.data;
};

export const sendKeyViolation = async (data) => {
  const res = await api.post(`/violations/key`, data);
  return res.data;
};

export const getAllSessionsForExam = async (examId) => {
  const res = await api.get(`/admin/exam/${examId}/candidates`);
  return res.data;
};
