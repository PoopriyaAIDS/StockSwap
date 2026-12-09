import axios from "axios"
const API = axios.create({
    baseURL:"https://stock-swap-62o1.vercel.app/"
})
export default API;