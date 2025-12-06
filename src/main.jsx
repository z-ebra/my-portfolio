// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom' // 引入路由
import './index.css' // 引入全局样式

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter 必须包裹在最外层，让整个应用都具备路由功能 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)