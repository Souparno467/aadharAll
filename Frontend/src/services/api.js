import axios from 'axios';

const BASE_URL = 'http://localhost:8888/api';

export const getPersons = () => axios.get(`${BASE_URL}/person`);
export const createPerson = (person) => axios.post(`${BASE_URL}/person`, person);
export const updatePerson = (id, person) => axios.put(`${BASE_URL}/person/${id}`, person);
export const deletePerson = (id) => axios.delete(`${BASE_URL}/person/${id}`);
