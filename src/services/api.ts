import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// 创建axios实例
const apiClient: AxiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // 示例API地址
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // 例如：添加认证token
    // if (config.headers) {
    //   config.headers['Authorization'] = `Bearer ${token}`;
    // }
    
    console.log('发送请求:', config);
    return config;
  },
  (error: AxiosError) => {
    // 对请求错误做些什么
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 对响应数据做点什么
    console.log('收到响应:', response);
    return response;
  },
  (error: AxiosError) => {
    // 对响应错误做点什么
    console.error('响应错误:', error);
    
    if (error.response) {
      // 服务器返回了错误状态码
      switch (error.response.status) {
        case 401:
          // 未授权，可能需要重新登录
          console.log('未授权，请重新登录');
          break;
        case 403:
          // 禁止访问
          console.log('禁止访问');
          break;
        case 404:
          // 请求的资源不存在
          console.log('请求的资源不存在');
          break;
        case 500:
          // 服务器内部错误
          console.log('服务器内部错误');
          break;
        default:
          console.log(`错误状态码: ${error.response.status}`);
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      console.log('网络错误，请检查网络连接');
    } else {
      // 其他错误
      console.log('请求配置错误:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// 封装常用的HTTP方法
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.get<T, AxiosResponse<T>>(url, config).then(response => response.data);
  },
  
  post: <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.post<T, AxiosResponse<T>>(url, data, config).then(response => response.data);
  },
  
  put: <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.put<T, AxiosResponse<T>>(url, data, config).then(response => response.data);
  },
  
  delete: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.delete<T, AxiosResponse<T>>(url, config).then(response => response.data);
  },
};

export default apiClient;