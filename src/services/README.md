# API服务使用指南

这个目录包含了用于处理网络请求的API服务模块，基于axios库构建。

## 目录结构

```
src/services/
├── api.ts        # API服务主文件
└── README.md     # 使用指南
```

## 快速开始

1. 确保已经安装了axios依赖：
   ```bash
   yarn add axios
   ```

2. 在组件中导入API服务：
   ```typescript
   import { api } from '../services/api';
   ```

3. 使用API服务进行请求：
   ```typescript
   // GET请求
   const data = await api.get('/users');
   
   // POST请求
   const newUser = await api.post('/users', { name: 'John', email: 'john@example.com' });
   ```

## API服务功能

### 基本配置

在`api.ts`文件中，我们创建了一个axios实例并进行了基本配置：

```typescript
const apiClient: AxiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // 默认API基础URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### 拦截器

#### 请求拦截器
在发送请求之前，可以添加认证token或其他需要的处理：

```typescript
apiClient.interceptors.request.use(
  (config) => {
    // 添加认证token示例
    // if (config.headers) {
    //   config.headers['Authorization'] = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

#### 响应拦截器
处理响应数据和错误：

```typescript
apiClient.interceptors.response.use(
  (response) => {
    // 直接返回响应数据
    return response.data;
  },
  (error) => {
    // 统一处理错误
    if (error.response) {
      // 根据状态码处理不同错误
      switch (error.response.status) {
        case 401:
          // 未授权处理
          break;
        case 404:
          // 资源不存在处理
          break;
        // 其他状态码处理
      }
    }
    return Promise.reject(error);
  }
);
```

### 封装的HTTP方法

API服务封装了常用的HTTP方法：

- `api.get<T>(url, config?)` - GET请求
- `api.post<T>(url, data?, config?)` - POST请求
- `api.put<T>(url, data?, config?)` - PUT请求
- `api.delete<T>(url, config?)` - DELETE请求

所有方法都支持TypeScript泛型，可以指定返回数据的类型。

## 在组件中使用

参考`src/components/ApiExample.tsx`文件中的示例：

```typescript
import { api } from '../services/api';

interface Post {
  id: number;
  title: string;
  body: string;
}

const fetchPosts = async () => {
  try {
    const data = await api.get<Post[]>('/posts');
    setPosts(data);
  } catch (error) {
    console.error('获取数据失败:', error);
  }
};
```

## 错误处理

API服务已经包含了基本的错误处理机制。在组件中，你可以通过try-catch语句来捕获和处理错误：

```typescript
try {
  const data = await api.get('/users');
  // 处理数据
} catch (error) {
  // 处理错误
  if (error.response) {
    // 服务器返回了错误状态码
    console.log('错误状态码:', error.response.status);
  } else if (error.request) {
    // 请求已发出但没有收到响应
    console.log('网络错误');
  } else {
    // 其他错误
    console.log('请求配置错误:', error.message);
  }
}
```

## 最佳实践

1. **统一错误处理**：在拦截器中处理通用错误，减少重复代码。

2. **类型安全**：使用TypeScript泛型定义API响应的数据类型。

3. **环境配置**：根据不同的环境（开发、测试、生产）配置不同的baseURL。

4. **请求取消**：对于可能频繁触发的请求（如搜索），考虑实现请求取消机制。

5. **缓存策略**：对于不经常变化的数据，可以实现简单的缓存机制。

6. **加载状态**：在组件中正确处理加载状态，提供良好的用户体验。

7. **认证处理**：在请求拦截器中自动添加认证信息，在响应拦截器中处理认证失败。

## 自定义配置

要修改API服务的配置，可以直接编辑`api.ts`文件：

1. **修改baseURL**：更改默认的API基础URL
2. **调整超时时间**：修改`timeout`值
3. **添加默认headers**：在`headers`中添加需要的默认请求头
4. **扩展拦截器**：根据需要添加更多的请求或响应处理逻辑

## 依赖

- axios: ^1.0.0

确保项目中已经安装了axios依赖：
```bash
yarn add axios