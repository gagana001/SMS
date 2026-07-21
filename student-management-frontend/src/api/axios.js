import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/"
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;
        
        // If the error is 401 and we haven't retried yet
        if (error.response && error.response.status === 401 && !originalRequest._retry) {
            // Avoid infinite loops by marking this request as retried
            originalRequest._retry = true;
            
            const refreshToken = localStorage.getItem("refresh");
            if (refreshToken) {
                try {
                    // Call the refresh endpoint (using general axios so we don't trigger interceptors)
                    const response = await axios.post("http://127.0.0.1:8000/api/token/refresh/", {
                        refresh: refreshToken
                    });
                    
                    const newAccessToken = response.data.access;
                    localStorage.setItem("access", newAccessToken);
                    
                    // Update Authorization header for original request and retry
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    console.error("Token refresh failed:", refreshError);
                    // Clear tokens and redirect to login
                    localStorage.removeItem("access");
                    localStorage.removeItem("refresh");
                    localStorage.removeItem("user");
                    window.location.href = "/";
                }
            } else {
                // No refresh token, redirect to login
                localStorage.removeItem("access");
                localStorage.removeItem("refresh");
                localStorage.removeItem("user");
                window.location.href = "/";
            }
        }
        return Promise.reject(error);
    }
);

export default api;
