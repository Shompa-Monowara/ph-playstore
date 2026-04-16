import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../conponents/Shared/Navbar';
import Footer from '../conponents/Shared/Footer';
import { ToastContainer } from 'react-toastify';

const RootLayout = () => {
    return (
        <div>
              <Navbar/>
            <Outlet/>
            <Footer/>

             <ToastContainer />
        </div>
    );
};

export default RootLayout;