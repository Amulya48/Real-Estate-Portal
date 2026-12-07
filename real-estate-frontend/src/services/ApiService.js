import axios from "axios";

const BASE_URL = "http://localhost:8081/api";

// ================= Property APIs =================

// Get All Properties
export const getProperties = () => {
    return axios.get(`${BASE_URL}/properties`);
};

// Get Property By ID
export const getPropertyById = (id) => {
    return axios.get(`${BASE_URL}/properties/${id}`);
};

// Add Property
export const addProperty = (property) => {
    return axios.post(`${BASE_URL}/properties`, property);
};

// ================= User APIs =================

export const registerUser = (user) => {
    return axios.post(`${BASE_URL}/users/register`, user);
};

export const loginUser = (user) => {
    return axios.post(`${BASE_URL}/users/login`, user);
};

// ================= Favorite APIs =================

export const addFavorite = (favorite) => {
    return axios.post(`${BASE_URL}/favorites`, favorite);
};

export const getFavorites = (userId) => {
    return axios.get(`${BASE_URL}/favorites/${userId}`);
};

// ================= Contact APIs =================

export const contactOwner = (contact) => {
    return axios.post(`${BASE_URL}/contact`, contact);
};