import React from 'react';
import Header from '../Components/header';
import Navbar4 from '../Components/navbar4';
import Contact from '../Components/contact';
import Footer from '../Components/footer';
import AccountPage from './AccountPage';
import Gamepad  from './Gamepad';

const ContactPage = () => {
  return (
    <div>
        <Header />
        <Navbar4 />
             <div className="border-b border-gray-300"></div>
        <Contact />
        <Footer />
        <AccountPage />
        <Gamepad />
    </div>
  )
}

export default ContactPage;