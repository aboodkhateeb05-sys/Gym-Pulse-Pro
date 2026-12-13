import axios from 'axios'

const axiosClint = axios.create({
    baseURL: `${import.meta.env.VITE_API_BAsE_URL}/api`
});

axiosClint.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

axiosClint.interceptors.response.use((response) => {
    return response;
}, (error) => {
    try {
        const { response } = error;
        if (response.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
    }catch(e){
        console.log(e);
    }
    return Promise.reject(error);
});

export default axiosClint;