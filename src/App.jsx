import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "../src/pages/Home.jsx";
import Footer from "./components/Footer";
import Experiences from "./pages/Experiences.jsx";
import Projects from "./pages/Projects.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experiences />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;