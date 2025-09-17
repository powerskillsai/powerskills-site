import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import WhoWeWorkWith from '../components/WhoWeWorkWith';
import Services from '../components/Services';
import Courses from '../components/Courses';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <>
      <Header />
      <Hero />
      <WhoWeWorkWith />
      <Services />
      <Courses />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

export default HomePage;