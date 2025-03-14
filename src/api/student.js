import axios from "axios"

const apiUrl = import.meta.env.VITE_API_URL



export const getAllStudents = async () => {
    try {
        const response = await axios.get(apiUrl);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const getStudentById = async (id) => {
    try {
        const response = await axios.get(`${apiUrl}/${id}`);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const createStudent = async (request) => {
    try {
        const response = await axios.post(`${apiUrl}`, request);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const deleteStudentById = async (id) => {
    try {
        const response = await axios.delete(`${apiUrl}/${id}`);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export const updateStudent = async (id,request) => {
    try {
        const response = await axios.put(`${apiUrl}/${id}`, request);
        console.log(response)
        return response.data
    } catch (error) {
        console.error(error)
    }
}