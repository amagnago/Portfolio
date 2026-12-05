import Header from "./components/Header";
import Hero from "./components/Hero";
import Games from "./components/Games";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Models from "./components/Models";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => (
  <>
    <a
      href="#games"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>
    <Header />
    <main>
      <Hero />
      <Games />
      <Experience />
      <Testimonials />
      <Models />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
