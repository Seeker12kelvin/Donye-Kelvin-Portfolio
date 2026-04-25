import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'

const renderElement = document.getElementById('root')

if(!renderElement){
  throw new Error('Could not find root')
}

createRoot(renderElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)