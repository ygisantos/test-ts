import axios from "./axios";

export async function fetchTodo() {
    try {
        const response = await axios.get("/todos");
        return response.data;
    } catch (error) {

    }
}