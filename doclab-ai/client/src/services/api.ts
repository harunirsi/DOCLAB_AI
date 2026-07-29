import axios from 'axios';
import { Document, Lab } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const uploadDocument = async (file: File, token?: string) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post<{ message: string; document: Document }>('/documents/upload', formData, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

export const uploadText = async (text: string, title: string, token?: string) => {
  const response = await api.post<{ message: string; document: Document }>('/documents/upload-text', { text, title }, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

export const uploadUrl = async (url: string, token?: string) => {
  const response = await api.post<{ message: string; document: Document }>('/documents/upload-url', { url }, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};

export const generateLab = async (documentId: string, settings: any, token?: string) => {
  const response = await api.post<{ message: string; lab: Lab }>(`/labs/generate/${documentId}`, settings, {
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return response.data;
};

export const fetchLabById = async (labId: string) => {
  const response = await api.get<Lab>(`/labs/${labId}`);
  return response.data;
};

export const fetchUserHistory = async (token: string) => {
  const response = await api.get<Document[]>('/documents/history', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const chatWithCopilot = async (labId: string, payload: { questionId: string, userMessage: string, chatHistory: any[] }) => {
  const response = await api.post<{ reply: string }>(`/labs/${labId}/chat`, payload);
  return response.data;
};

export const saveLabProgress = async (labId: string, score: number, token: string) => {
  const response = await api.post(`/labs/${labId}/progress`, { score }, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
