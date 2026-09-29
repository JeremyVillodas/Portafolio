import MainLayout from './layouts/MainLayout/MainLayout';
import Hero from './sections/Hero/Hero';
import Contact from './sections/Contact/Contact';
import Skills from './sections/Skills/Skills';
import Projects from './sections/Projects/Projects';

function App() {
  return (
    <MainLayout>
      <Hero />
      <Skills />
      <Projects />
      <Contact />
    </MainLayout>
  );
}

export default App;
