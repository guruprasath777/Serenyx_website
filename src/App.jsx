import { useState } from 'react';

import Nav from './components/Nav.jsx';
import ChatBot from './components/ChatBot.jsx';
import Hero from './components/Hero.jsx';
import Statement from './components/Statement.jsx';
import Services from './components/Services.jsx';
import Works from './components/Works.jsx';
import Pricing from './components/Pricing.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { showWork } from './data/site.js';

export default function App() {
  // Choosing a package in Pricing fills it in on the contact form.
  const [chosen, setChosen] = useState('');

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Services />
        {showWork && <Works />}
        <Pricing onChoose={setChosen} />
        <Faq />
        <Contact chosen={chosen} onChoose={setChosen} />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
