import { useMutation } from "@apollo/client/react";
import { ADD_BOOK } from "./queries/addBook";
import { GET_BOOKS } from "./queries/getBooks";
import { useState } from "react";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const [addBook] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const submit = (e) => {
    e.preventDefault();
    addBook({ variables: { title, author } });
    console.log(`Added book: ${title} by ${author}`);
  };

  return (
    <form onSubmit={submit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
      />
      <button type="submit">Add Book</button>
    </form>
  );
}
