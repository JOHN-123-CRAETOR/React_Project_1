import React, {useState} from'react';

export default function ReadingList(){
    const [books, setBooks] = useState([]);
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [type, setType] = useState("Story");
    const [filter, setFilter] = useState("All");


    function handleAddBtn(){
        if(title.trim() === "" && author.trim() === ""){
            window.alert("Please fill the Title and Author fields");
            return;
        }

        if(title.trim() === ""){
            window.alert("Please fill the Title field");
            return;
        }

        if(author.trim() === ""){
            window.alert("Please fill the Author field");
            return;
        }

        const newBook = {
            id: Date.now(),
            title,
            author,
            type,
            read: false
        }

        setBooks([...books, newBook]);
        setTitle("");
        setAuthor("");

    }

    function toggleRead(id){
        setBooks(
        books.map((book) => 
            book.id === id
            ? {...book, read: !book.read}
            : book
        )    
        );
        

    }

    const filterBooks = 
        filter === "All"
        ? books
        : filter === "Read"
        ? books.filter((book) => book.read)
        : books.filter((book) => !book.read);
        

        function RemoveBook(id){
            setBooks(books.filter((book) => id !== book.id));
        }

        function clearAll(){
            setBooks([]);
        }

        const total = books.length;

        const BooksRead = books.filter((book) => book.read).length
    







return (
  <div className="flex justify-center mt-6 font-medium w-full px-4">
    <div className="flex flex-col items-center w-full max-w-screen-lg text-center">
      <p className="text-3xl font-sans mb-4">📖Reading List</p>

      <div className="flex flex-col sm:flex-row justify-center gap-3 items-center w-full">
        <div className="flex flex-col gap-3 w-full sm:flex-row sm:justify-center m-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="p-2 border rounded-md w-full"
          />
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Author"
            className="p-2 border rounded-md w-full"
          />
          <select 
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border-none py-2 px-10 rounded-sm bg-gray-400">
            <option>Poem</option>
            <option>Drama</option>
            <option>Story</option>
          </select>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border-none rounded-md py-2 px-2 bg-gray-300 w-full hover:bg-gray-400 sm:w-auto"
        >
          <option>All</option>
          <option>Read</option>
          <option>Unread</option>
        </select>

        <button
          onClick={handleAddBtn}
          className="border-none w-full sm:w-auto py-2 px-6 rounded-md bg-green-400 text-white hover:bg-green-600"
        >
          Add
        </button>
      </div>

      {filterBooks.length === 0 ? (
        <p className="italic text-gray-400">No book yet, Add one!</p>
      ) : (
        <table className="border w-full m-10">
          <thead>
            <tr className="border bg-gray-300">
              <th className="border p-3">#</th>
              <th className="border p-3">Title</th>
              <th className="border p-3">Author</th>
              <th className="border p-3">Type</th>
              <th className="border p-3">Read</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>
          <tbody className="[&>tr:nth-child(even)]:bg-gray-200 [&>tr:nth-child(odd)]:bg-white">
            {filterBooks.map((book, index) => (
              <tr key={book.id}>
                <td className="border p-4">{index + 1}</td>
                <td className="border p-4">{book.title}</td>
                <td className="border p-4">{book.author}</td>
                <td className="border p-4">{book.type}</td>
                <td className="border p-4">
                  <input
                    type="checkbox"
                    checked={book.read}
                    onChange={() => toggleRead(book.id)}
                  />
                </td>
                <td className="border p-4">
                  <button
                    onClick={() => RemoveBook(book.id)}
                    className="border-none bg-red-500 rounded-md py-1 px-2 hover:bg-red-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {books.length > 0 && (
        <div>
          <p className="mb-4">Total Books: {total} | Books Read: {BooksRead}</p>
          <button
            onClick={clearAll}
            className="border-none rounded-md py-1 px-2 bg-gray-400 hover:bg-gray-500"
          >
            Clear All
          </button>
        </div>
      )}
    </div>
  </div>
);

}