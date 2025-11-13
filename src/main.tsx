import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ReactDOM from "react-dom/client";
import App from './App';


const container = document.getElementById('root')!;
ReactDOM.createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
