import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Academics from "./components/Academics";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Admissions from "./components/Admissions";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Academics />
      <Gallery />
      <Testimonials />
      <Admissions />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;