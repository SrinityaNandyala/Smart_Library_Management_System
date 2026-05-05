import React, { useEffect, useState } from "react";
import axios from "axios";

function BookList() {
  const [books, setBooks] = useState([]);

  const fetchBooks = () => {
    axios.get("http://localhost:8081/api/books")
      .then(res => setBooks(res.data));
  };

  const deleteBook = (id) => {
    axios.delete(`http://localhost:8081/api/books/${id}`)
      .then(() => {
        alert("Book Deleted");
        fetchBooks();
      });
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <h2>Book List</h2>

      <button onClick={fetchBooks}>Refresh</button>

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Available</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>{book.availableCount}</td>
              <td>
                <button onClick={() => deleteBook(book.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;