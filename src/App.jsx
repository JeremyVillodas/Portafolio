import { Route, Routes } from 'react-router';
import MainLayout from './layouts/MainLayout/MainLayout';
import Home from './pages/Home/Home';
import SimpleLayout from './layouts/SimpleLayout/SimpleLayout';
import ProjectDetails from './pages/ProjectDetails/ProjectDetails';
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route element={<SimpleLayout />}>
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Route>
    </Routes>
  );
}

export default App;
