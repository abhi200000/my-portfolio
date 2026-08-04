import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import About from "./components/About/About.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Journey from "./components/Journey/Journey.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";


function App() {

  return (

    <div className="
      min-h-screen
      bg-slate-950
      text-white
      overflow-x-hidden
    ">


      <Navbar />


      <main>

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Journey />

        <Contact />

      </main>


      <Footer />


    </div>

  );

}


export default App;