import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Greeting from './Greeting.jsx'
// import App from './Animals.jsx';
import App from './Button.jsx';
import Person from './Person.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Person />
  </StrictMode>,
)
