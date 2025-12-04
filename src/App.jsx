import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from './Pages/LandingPage';
import AboutPage from './Pages/About';
import NavBar from "./Components/NavBar";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";
import Offerings from "./Pages/Offerings";
import Packages from "./Pages/Packages";
import PackageDetail from "./Pages/PackageDetails"; // Import this new detail page

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/offerings" element={<Offerings />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:id" element={<PackageDetail />} /> {/* Dynamic Route */}
      </Routes>
    </Router>
  );
}
export default App;
