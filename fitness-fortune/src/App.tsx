import { Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Programs } from './pages/Programs';
import { ProgramDetail } from './pages/ProgramDetail';
import { Trainers } from './pages/Trainers';
import { TrainerDetail } from './pages/TrainerDetail';
import { Membership } from './pages/Membership';
import { Gallery } from './pages/Gallery';
import { Transformations } from './pages/Transformations';
import { Testimonials } from './pages/Testimonials';
import { Contact } from './pages/Contact';
import { FreeTrial } from './pages/FreeTrial';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/programs/:slug" element={<ProgramDetail />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/trainers/:slug" element={<TrainerDetail />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/transformations" element={<Transformations />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/free-trial" element={<FreeTrial />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
