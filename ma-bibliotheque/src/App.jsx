
import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Book from "./components/Book.jsx";

const books = [
    { id: 1, title: "Dune", author: "Frank Herbert", status:"Lu"},
    { id: 2, title: "L'Académie des loups", author: "Jocabel Caballero", status:"À lire"},
    { id: 3, title: "Morsures", author: "Maxime Chattam", status:"À lire"},
    { id: 4, title: "L'étranger", author: "Albert Camus", status:"Lu"},
    { id: 5, title: "Madame Bovary", author: "Gustave Flaubert", status:"En cours"},
    { id: 6, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", status:"Lu"},
]

function App() {
  return (
      <div>
        <Header/>
        <p>Voici la liste de mes livres</p>
          {books.length === 0 ? (
              <p>No books yet</p>
          ) : (
              books.map((book) => (
              <Book key={book.id} title={book.title} author={book.author} status={book.status}/>
          ))
          )}
        <Footer/>
      </div>
  )
}

export default App