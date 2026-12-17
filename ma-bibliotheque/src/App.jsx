
import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Livre from "./components/Livre.jsx";

function App() {
  return (
      <div>
        <Header/>
        <p>Ici viendra la liste de mes livres</p>
          <Livre title="Dune" author="Frank Herbert" year={1965} />
          <Livre title="L'Académie des loups" author="Jocabel Caballero" year={2025} />
          <Livre title="Morsures" author="Maxime Chattam" year={2026} />
        <Footer/>
      </div>
  )
}

export default App