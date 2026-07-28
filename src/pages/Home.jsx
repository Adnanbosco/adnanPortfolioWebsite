import React from 'react';
import Hero from '../components/Hero.jsx';
import Skills from '../components/Skills.jsx';
import Work from '../components/Work.jsx';
import About from '../components/About.jsx';
// import Testimonials from '../components/Testimonials.jsx';
// import Blog from '../components/Blog.jsx';
// import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Work />
      <About />
      {/* <Testimonials />
      <Blog />
      <Contact /> */}
    </>
  );
}
