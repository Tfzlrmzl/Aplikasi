import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PortoMuse from './components/PortoMuse';
import PortoEditing from './components/PortoEditing';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <PortoMuse />
      <PortoEditing />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
