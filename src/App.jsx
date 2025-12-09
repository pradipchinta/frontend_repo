import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useQuery } from "@apollo/client/react";
import { GET_BOOKS } from "./queries/getBooks";
import AddBook from "./AddBook";
function App() {
  const { data, loading } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  return (
    <div>
      <h1>Books</h1>
      {data.books.map((book) => (
        <p key={book.id}>
          {book.title} — {book.author}
        </p>
      ))}

      <div>
        <AddBook />
      </div>
    </div>
  );
}

export default App;
