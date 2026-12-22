import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AiKoll from './components/AiKoll';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-bas [overflow-x:clip] w-full">
      <Navbar />
      <main className="[overflow-x:clip] w-full">
        <Hero />
        <AiKoll />
        <Portfolio />
        <Services />
        {/* About sits right before Contact (as on excellent-timing.com) */}
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;