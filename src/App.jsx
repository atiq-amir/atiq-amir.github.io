import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Cursor from "./components/Cursor";
import ScrollBar from "./components/ScrollBar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Showcase />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <Toast />
      <ScrollBar />
      <Cursor />
    </>
  );
}

export default App;
