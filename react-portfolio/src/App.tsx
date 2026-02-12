import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Work from '@/pages/Work';
import Projects from '@/pages/Projects';
import Publications from '@/pages/Publications';
import WorkDetail from '@/pages/WorkDetail';
import AwardsPatents from '@/pages/AwardsPatents';
import Courses from '@/pages/Courses';
import People from '@/pages/People';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/projects" element={<Projects />} />
          <Route path="/work/publications" element={<Publications />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/awards-patents" element={<AwardsPatents />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/people" element={<People />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
