import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import api from './service'
import { setRequest } from './utils/request'

// This app's Select / MultiSelect keep using its own axios client (base URL, headers, encryption)
setRequest((url, params) => api.get(url, { params }))

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
