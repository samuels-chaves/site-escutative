import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Sobre from "../sections/Sobre";
import Metodo from "../sections/Metodo";
import ParaEscolas from "../sections/ParaEscolas";
import Conteudos from "../sections/Conteudos";
import Contato from "../sections/Contato";
import Footer from "../components/Footer";
import FloatingContact from "../components/FloatingContact";

function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Sobre />
      <Metodo />
      <ParaEscolas />
      <Conteudos />
      <Contato />
      <Footer />

      <FloatingContact />
    </main>
  );
}

export default Home;
