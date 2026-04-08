
import axios from 'axios';

const API_URL = "http://127.0.0.1:8000/members/";

export const getMembers = () => axios.get(API_URL);
export const addMember = (data) => axios.post(API_URL, data);
export const updateMember = (id, data) => axios.put(`${API_URL}${id}`, data);
export const deleteMember = (id) => axios.delete(`${API_URL}${id}`);