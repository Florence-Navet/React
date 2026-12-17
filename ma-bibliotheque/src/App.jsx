
import './App.css'
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Book from "./components/Book.jsx";
import {useState} from "react";
import book from "./components/Book.jsx";

const initialBooks = [
    { id: 1, title: "Dune", author: "Frank Herbert", status:"Lu"},
    { id: 2, title: "L'Académie des loups", author: "Jocabel Caballero", status:"À lire"},
    { id: 3, title: "Morsures", author: "Maxime Chattam", status:"À lire"},
    { id: 4, title: "L'étranger", author: "Albert Camus", status:"Lu"},
    { id: 5, title: "Madame Bovary", author: "Gustave Flaubert", status:"En cours"},
    { id: 6, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", status:"Lu"},
]

function Counter() {
    const [count, setCount] = useState(0)

    return (
        <button onClick={() => setCount(count + 1)}>
            Clicked {count} times
        </button>
    )
}



function App() {

    const [books, setBooks] = useState(initialBooks)

    function markAsRead(id) {
        setBooks(books.map((book) =>
            book.id === id ? { ...book, status: "Lu" } : book
        ))
    }
  return (
      <div>
        <Header/>
          <Counter/>
        <p>Voici la liste de mes livres</p>
          {books.length === 0 ? (
              <p>No books yet</p>
          ) : (
              books.map((book) => (
              <Book key={book.id} title={book.title} author={book.author} status={book.status} onMarkAsRead={() => markAsRead(book.id)} />
          ))
          )}
        <Footer/>
      </div>
  )
}

export default App