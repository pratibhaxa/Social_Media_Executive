import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedWork from './components/FeaturedWork';
import Tools from './components/Tools';
import Capabilities from './components/Capabilities';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navigation />

      <main id="main-content">
        <Hero />
        <About />
        <FeaturedWork />
        <Tools />
        <Capabilities />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
