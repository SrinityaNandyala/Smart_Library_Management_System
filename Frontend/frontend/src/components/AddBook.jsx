import React, { useState } from "react";
import axios from "axios";

function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    availableCount: 0
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const addBook = () => {
    axios.post("http://localhost:8081/api/books", book)
      .then(() => alert("Book Added Successfully"))
      .catch(err => console.error(err));
  };

  return (
    <div className="form">
      <h2>Add Book</h2>

      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="author" placeholder="Author" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="availableCount" placeholder="Count" onChange={handleChange} />

      <button onClick={addBook}>Save Book</button>
    </div>
  );
}

export default AddBook;