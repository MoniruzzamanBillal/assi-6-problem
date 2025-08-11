const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
  { title: "Moby Dick", author: "Herman Melville", year: 1851 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951 },
];

function getBookTitles(books) {
  const bookTitle = books.map((book) => book.title);

  console.log(bookTitle);
}

getBookTitles(books);
