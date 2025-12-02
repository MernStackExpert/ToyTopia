import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import { ToastContainer } from 'react-toastify';

const Root = () => {
return (
    
<div 
      className='flex flex-col min-h-screen max-w-7xl mx-auto'
      data-aos="fade-in"
      data-aos-duration="1000" 
    >
<header className='sticky top-0 z-50'>
 <Navbar></Navbar>
</header>
 <main className='flex-grow'>
 <Outlet></Outlet>
 </main>
 <footer>
  <Footer></Footer>
 </footer>
 <ToastContainer />
 </div>
);
};

export default Root;