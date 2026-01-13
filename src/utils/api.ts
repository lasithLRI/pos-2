import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

export const baseUrl = 'http://localhost:8080/openapi_cxf_server_war/sales';

const apiInstance: AxiosInstance = axios.create({
    baseURL: baseUrl,
    withCredentials: false
});

// apiInstance.interceptors.response.use(
//     (response) => response,
//     (error) => {
//         if (error.response && error.response.status === 401) {
//             console.warn("No active session found. Redirecting to login...");

//             window.location.href = "https://localhost:8444/ob_demo_backend_war/login";
//             // window.location.href =  error.response.headers["x-login-url"];
//             // window.location.href = "https://api.asgardeo.io/t/lasith123456/oauth2/authorize" +
//             //     "?response_type=code" +
//             //     "&client_id=rAU9anoJRiyAqlO4DlQAIOiBx7Ia" +
//             //     "&scope=openid basic" +
//             //     "&redirect_uri=http://localhost:8080/ob_demo_backend_war/oauth2callback";

//             return new Promise(() => {}); // Stop the error from bubbling to the component
//         }
//         return Promise.reject(error);
//     }
// );

// const fetchData = async (endpoint:string, options?:AxiosRequestConfig)=>{

//     const url = `${baseUrl}/${endpoint}`;

//     try{
//         const response = await apiInstance.get(url, options);
//         console.log(response.data);

//         return response.data;

//     }catch (e) {
//         console.error(`error in fetchData: ${e}`);
//         throw e;
//     }
// }


/* ---------- GET ---------- */

const getData = async <T>(endpoint: string,options?: AxiosRequestConfig): Promise<T> => {
    const response = await apiInstance.get<T>(endpoint, options);
    return response.data;
};

/* ---------- POST ---------- */

const postData = async <T>(endpoint: string,data?: unknown,options?: AxiosRequestConfig): Promise<T> => {
    const response = await apiInstance.post<T>(endpoint, data, options);
    return response.data;
};

/* ---------- API Service ---------- */

interface ApiService { 
    get: <T>(endpoint: string, options?: AxiosRequestConfig) => Promise<T>;
    post: <T>(
        endpoint: string,
        data?: unknown,
        options?: AxiosRequestConfig
    ) => Promise<T>;
}

export const api: ApiService = {
    get: getData,
    post: postData
};
