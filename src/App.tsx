import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app" style={{transition:"all 3s ease-in-out"}}>
      <Header />
      {/* <main> */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      {/* </main> */}
      <Footer />
    </div>
  );
}

export default App;