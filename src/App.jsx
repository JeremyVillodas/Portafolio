import MainLayout from './layouts/MainLayout/MainLayout';
import Aboutme from './sections/aboutme/aboutme';
import Contact from './sections/Contact/Contact';

function App() {
  return (
    <MainLayout>
      <Aboutme />
      <Contact />
    </MainLayout>
  );
}

export default App;
