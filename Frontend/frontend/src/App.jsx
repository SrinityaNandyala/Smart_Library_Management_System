import React, { useState } from "react";
import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="container">
      <h1>📚 SmartLibrary</h1>

      {/* Buttons */}
      <div className="menu">
        <button onClick={() => setPage("add")}>Add Book</button>
        <button onClick={() => setPage("view")}>View Books</button>
      </div>

      {/* Page Rendering */}
      {page === "add" && <AddBook />}
      {page === "view" && <BookList />}
    </div>
  );
}

export default App;