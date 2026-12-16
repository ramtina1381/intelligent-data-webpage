import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Industries from './components/Industries.jsx';
import Process from './components/Process.jsx';
import Work from './components/Work.jsx';
import Packages from './components/Packages.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [pkg, setPkg] = useState('Not sure yet');
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <Industries />
        <Process />
        <Work />
        <Packages onPick={setPkg} />
        <Faq />
        <Contact pkg={pkg} setPkg={setPkg} />
      </main>
      <Footer />
    </>
  );
}
