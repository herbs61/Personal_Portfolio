import { useEffect, useState } from 'react';
import Navbar from './components/features/navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import CVPage from './components/CVPage';
import './App.css';

function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const isCvRoute = route === '#/cv';

  return (
    <div className="App">
      <Navbar isCvPage={isCvRoute} />
      {isCvRoute ? (
        <CVPage />
      ) : (
        <>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </>
      )}
    </div>
  );
}

export default App;
