import axios from "axios"
const API = axios.create({
    baseURL:"http://localhost5000"
})
export default API;