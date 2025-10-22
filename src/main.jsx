import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router' 
import { route } from './Routes/Route.jsx'
import AuthProvider from './Contexts/AuthProvider.jsx'


import AOS from 'aos'
import 'aos/dist/aos.css'; 

AOS.init({
    duration: 1000, 
    once: false, 
});


createRoot(document.getElementById('root')).render(
<StrictMode>
<AuthProvider>
<RouterProvider router={route}></RouterProvider>
 </AuthProvider>
 </StrictMode>,
)