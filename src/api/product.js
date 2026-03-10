import axios from "axios"

const apiUrl = import.meta.env.VITE_API_URL


export const getAllproducts = async () => {
    try {
        const response = await axios.get(apiUrl);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const getproductById = async (id) => {
    try {
        const response = await axios.get(`${apiUrl}/${id}`);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const createproduct = async (request) => {
    try {
        const response = await axios.post(`${apiUrl}`, request);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const deleteproductById = async (id) => {
    try {
        const response = await axios.delete(`${apiUrl}/${id}`);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const updateproduct = async (id, request) => {
    try {
        const response = await axios.put(`${apiUrl}/${id}`, request);
        console.log(response)
        return response.data
    } catch (error) {
        console.error(error)
    }
}