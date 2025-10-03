import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Benefits from './components/sections/Benefits';
import About from './components/sections/About';
import Services from './components/sections/Services';
import ElectronicRecycling from './components/sections/ElectronicRecycling';
import Contact from './components/sections/Contact';
import './styles/animations.css';
import WhatsAppButton from './components/layout/whatsAppButton';

function App() {
  return (
    <div className="font-arimo">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Services />
        <ElectronicRecycling />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;