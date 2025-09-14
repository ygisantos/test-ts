import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
})

export default api;