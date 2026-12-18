class Book {
  constructor(title, author, isBorrowed = false) {
    this.title = title;
    this.author = author;
    this.isBorrowed = isBorrowed;
  }

  toggleBorrowStatus() {
    this.isBorrowed = !this.isBorrowed;
    return this.isBorrowed;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    if (!(book instanceof Book)) {
      return false;
    }

    this.books.push(book);
    return true;
  }

  removeBook(title) {
    const index = this.books.findIndex(function (book) {
      return book.title.toLowerCase() === title.toLowerCase();
    });

    if (index === -1) {
      return false;
    }

    this.books.splice(index, 1);
    return true;
  }

  findBookByTitle(title) {
    const query = title.toLowerCase();

    return this.books.filter(function (book) {
      return book.title.toLowerCase().includes(query);
    });
  }

  getAvailableBooks() {
    return this.books.filter(function (book) {
      return !book.isBorrowed;
    });
  }

  getStatsByAuthor() {
    const stats = {};

    this.books.forEach(function (book) {
      if (stats[book.author]) {
        stats[book.author] += 1;
      } else {
        stats[book.author] = 1;
      }
    });

    return stats;
  }
}

const library = new Library();

library.addBook(new Book("Война и мир", "Лев Толстой"));
library.addBook(new Book("Анна Каренина", "Лев Толстой"));
library.addBook(new Book("Преступление и наказание", "Фёдор Достоевский"));
library.addBook(new Book("Идиот", "Фёдор Достоевский", true));
library.addBook(new Book("Мастер и Маргарита", "Михаил Булгаков"));

const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const searchInput = document.getElementById("searchInput");
const booksBody = document.getElementById("booksBody");
const statsList = document.getElementById("statsList");
const message = document.getElementById("message");

function renderBooks(list) {
  booksBody.innerHTML = "";

  if (list.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 4;
    cell.textContent = "Книги не найдены";

    row.appendChild(cell);
    booksBody.appendChild(row);
    return;
  }

  list.forEach(function (book) {
    const row = document.createElement("tr");
    row.className = book.isBorrowed ? "borrowed" : "available";

    const titleCell = document.createElement("td");
    titleCell.textContent = book.title;

    const authorCell = document.createElement("td");
    authorCell.textContent = book.author;

    const statusCell = document.createElement("td");
    statusCell.textContent = book.isBorrowed ? "Выдана" : "В наличии";

    const actionsCell = document.createElement("td");

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = book.isBorrowed ? "Вернуть" : "Выдать";
    toggleBtn.addEventListener("click", function () {
      book.toggleBorrowStatus();
      renderAll();
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Удалить";
    removeBtn.addEventListener("click", function () {
      library.removeBook(book.title);
      renderAll();
    });

    actionsCell.appendChild(toggleBtn);
    actionsCell.appendChild(removeBtn);

    row.appendChild(titleCell);
    row.appendChild(authorCell);
    row.appendChild(statusCell);
    row.appendChild(actionsCell);

    booksBody.appendChild(row);
  });
}

function renderStats() {
  statsList.innerHTML = "";

  const stats = library.getStatsByAuthor();
  const authors = Object.keys(stats);

  if (authors.length === 0) {
    const item = document.createElement("li");
    item.textContent = "Нет данных";
    statsList.appendChild(item);
    return;
  }

  authors.forEach(function (author) {
    const item = document.createElement("li");
    item.textContent = author + ": " + stats[author];
    statsList.appendChild(item);
  });
}

function renderAll() {
  renderBooks(library.books);
  renderStats();
}

document.getElementById("addBtn").addEventListener("click", function () {
  const title = titleInput.value.trim();
  const author = authorInput.value.trim();

  if (title === "" || author === "") {
    message.textContent = "Заполните название и автора";
    return;
  }

  library.addBook(new Book(title, author));

  titleInput.value = "";
  authorInput.value = "";
  message.textContent = "";

  renderAll();
});

document.getElementById("searchBtn").addEventListener("click", function () {
  renderBooks(library.findBookByTitle(searchInput.value.trim()));
});

document.getElementById("showAllBtn").addEventListener("click", function () {
  searchInput.value = "";
  renderAll();
});

document.getElementById("availableBtn").addEventListener("click", function () {
  renderBooks(library.getAvailableBooks());
});

renderAll();
