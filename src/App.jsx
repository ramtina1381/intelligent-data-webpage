import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Industries from './components/Industries.jsx';
import Process from './components/Process.jsx';
import Work from './components/Work.jsx';
import Packages from './components/Packages.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import PageHead from './components/PageHead.jsx';
import CtaBand from './components/CtaBand.jsx';
import { company } from './config.js';
import { Link, usePath } from './router.jsx';

const pages = {
  '/': {
    title: `${company.name} | Websites, dashboards, AI chatbots and marketing`,
    render: () => (
      <>
        <Hero />
        <Services summary />
        <Process />
        <CtaBand />
      </>
    ),
  },
  '/services': {
    title: `Services | ${company.name}`,
    render: () => (
      <>
        <PageHead
          kicker="Services"
          title="What we build for you"
          lead="A website that does real work for you, a clear view of the numbers, a steady flow of new customers, and AI that handles the busywork. We do all four, and connect them so the data flows on its own."
        />
        <Services />
        <Industries />
        <CtaBand />
      </>
    ),
  },
  '/work': {
    title: `Work | ${company.name}`,
    render: () => (
      <>
        <PageHead kicker="Work" title="Selected work" lead="A recent client launch, and two examples of the kind of system we build." />
        <Work />
        <CtaBand title="Have a project like these in mind?" />
      </>
    ),
  },
  '/pricing': {
    title: `Pricing | ${company.name}`,
    render: ({ setPkg }) => (
      <>
        <PageHead
          kicker="Pricing"
          title="Packages and pricing"
          lead="Typical price ranges. Every project gets a fixed quote after the discovery call."
        />
        <Packages onPick={setPkg} />
        <Faq />
      </>
    ),
  },
  '/contact': {
    title: `Contact | ${company.name}`,
    render: ({ pkg, setPkg }) => <Contact pkg={pkg} setPkg={setPkg} />,
  },
};

function NotFound() {
  return (
    <PageHead title="Page not found" lead={<>That page does not exist. <Link to="/">Go to the home page</Link>.</>} />
  );
}

export default function App() {
  const path = usePath();
  const [pkg, setPkg] = useState('Not sure yet');
  const mainRef = useRef(null);
  const first = useRef(true);
  const page = pages[path];

  useEffect(() => {
    document.title = page ? page.title : `Page not found | ${company.name}`;
    const canonical = document.querySelector('link[rel=canonical]');
    if (canonical) canonical.href = `https://intelligent-data.ca${path === '/' ? '/' : path}`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [path, page]);

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" ref={mainRef} tabIndex={-1}>
        {page ? page.render({ pkg, setPkg }) : <NotFound />}
      </main>
      <Footer />
    </>
  );
}
