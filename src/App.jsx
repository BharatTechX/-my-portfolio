import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './component/Header';
import Footer from './component/Footer';

import Home from './Page/Home';
import About from './Page/About';
import Project from './Page/Project';
import Contact from './Page/Contact';

function App() {
  return (
    <Router>
      
      <Header/>
      <div className="container" style={{paddingTop:"60px"}}>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          <Route path="project" element={<Project />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <div className="grid-layout"></div>
      <Footer />
    </Router>
  );
}

export default App;
