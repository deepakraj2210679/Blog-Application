import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter as Router} from 'react-router-dom';
import App from './App.jsx'
import {Toaster} from "react-hot-toast";
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Header/> 
        <App />
      <Footer/>
  </Router>
   <Toaster/>
  </StrictMode>,
)
