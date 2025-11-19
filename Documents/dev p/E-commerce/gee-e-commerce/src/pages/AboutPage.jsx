import Header from "../Components/header";
import Navbar3 from "../Components/navbar3";
import About from "../Components/about";
import Aboutk from "../Components/aboutk";
import Footer from "../Components/footer";

import React from 'react';

const AboutPage = () => {
    return (
        <div>
            <Header />
            <Navbar3 />
                 <div className="border-b border-gray-300"></div>
            <About />
            <Aboutk />
            <Footer />
        </div>
    );
}

export default AboutPage;
