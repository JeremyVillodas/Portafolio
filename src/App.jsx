import MainLayout from './layouts/MainLayout/MainLayout';
import Hero from './sections/Hero/Hero';
import Contact from './sections/Contact/Contact';
import Skills from './sections/Skills/Skills';

function App() {
  return (
    <MainLayout>
      <Hero />
      <Skills />
      <Contact />
    </MainLayout>
  );
}

export default App;
