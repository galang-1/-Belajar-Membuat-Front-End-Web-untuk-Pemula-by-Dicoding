const STORAGE_KEY = 'BOOKSHELF_APPS';
let books = [];
let editingBookId = null;

// ================== STORAGE ==================
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
}

// ================== RENDER ==================
function renderBooks() {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  incompleteList.innerHTML = '';
  completeList.innerHTML = '';

  books.forEach((book) => {
    const bookElement = createBookElement(book);

    if (book.isComplete) {
      completeList.append(bookElement);
    } else {
      incompleteList.append(bookElement);
    }
  });
}

// ================== CREATE ELEMENT ==================
function createBookElement(book) {
  const container = document.createElement('div');
  container.setAttribute('data-bookid', book.id);
  container.setAttribute('data-testid', 'bookItem');

  const title = document.createElement('h3');
  title.setAttribute('data-testid', 'bookItemTitle');
  title.innerText = book.title;

  const author = document.createElement('p');
  author.setAttribute('data-testid', 'bookItemAuthor');
  author.innerText = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.setAttribute('data-testid', 'bookItemYear');
  year.innerText = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement('div');

  // ================== TOGGLE ==================
  const toggleButton = document.createElement('button');
  toggleButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
  toggleButton.innerText = book.isComplete
    ? 'Belum selesai dibaca'
    : 'Selesai dibaca';

  toggleButton.addEventListener('click', () => {
    toggleBook(book.id);
  });

  // ================== DELETE ==================
  const deleteButton = document.createElement('button');
  deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteButton.innerText = 'Hapus Buku';

  deleteButton.addEventListener('click', () => {
    if (confirm('Yakin ingin menghapus buku ini?')) {
      deleteBook(book.id);
    }
  });

  // ================== EDIT ==================
  const editButton = document.createElement('button');
  editButton.setAttribute('data-testid', 'bookItemEditButton');
  editButton.innerText = 'Edit Buku';

  editButton.addEventListener('click', () => {
    editBook(book.id);
  });

  buttonContainer.append(toggleButton, deleteButton, editButton);
  container.append(title, author, year, buttonContainer);

  return container;
}

// ================== CRUD ==================
function addBook(title, author, year, isComplete) {
  if (editingBookId !== null) {
    // MODE EDIT
    const book = books.find((b) => b.id === editingBookId);
    if (book) {
      book.title = title;
      book.author = author;
      book.year = Number(year);
      book.isComplete = isComplete;
    }
    editingBookId = null;
  } else {
    // MODE TAMBAH
    const newBook = {
      id: new Date().getTime(),
      title,
      author,
      year: Number(year),
      isComplete,
    };

    books.push(newBook);
  }

  saveData();
  renderBooks();

  // reset teks tombol
  document.querySelector('#bookForm button span').innerText =
    'Belum selesai dibaca';
}

function toggleBook(id) {
  const book = books.find((b) => b.id === id);
  if (book) {
    book.isComplete = !book.isComplete;
    saveData();
    renderBooks();
  }
}

function deleteBook(id) {
  books = books.filter((book) => book.id !== id);
  saveData();
  renderBooks();
}

// ================== EDIT ==================
function editBook(id) {
  const book = books.find((b) => b.id === id);
  if (!book) return;

  document.getElementById('bookFormTitle').value = book.title;
  document.getElementById('bookFormAuthor').value = book.author;
  document.getElementById('bookFormYear').value = book.year;
  document.getElementById('bookFormIsComplete').checked = book.isComplete;

  editingBookId = id;

  document.querySelector('#bookForm button span').innerText =
    book.isComplete ? 'Selesai dibaca' : 'Belum selesai dibaca';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================== FORM ==================
document.getElementById('bookForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const title = document.getElementById('bookFormTitle').value.trim();
  const author = document.getElementById('bookFormAuthor').value.trim();
  const year = document.getElementById('bookFormYear').value;
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  if (!title || !author || !year) {
    alert('Semua field harus diisi!');
    return;
  }

  addBook(title, author, year, isComplete);
  e.target.reset();
});

// ================== SEARCH ==================
document.getElementById('searchBook').addEventListener('submit', (e) => {
  e.preventDefault();

  const keyword = document
    .getElementById('searchBookTitle')
    .value.toLowerCase();

  const filtered = books.filter((book) =>
    book.title.toLowerCase().includes(keyword)
  );

  renderFilteredBooks(filtered);
});

function renderFilteredBooks(filteredBooks) {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  incompleteList.innerHTML = '';
  completeList.innerHTML = '';

  filteredBooks.forEach((book) => {
    const bookElement = createBookElement(book);

    if (book.isComplete) {
      completeList.append(bookElement);
    } else {
      incompleteList.append(bookElement);
    }
  });
}

// ================== UX CHECKBOX ==================
document
  .getElementById('bookFormIsComplete')
  .addEventListener('change', function () {
    const span = document.querySelector('#bookForm button span');
    span.innerText = this.checked
      ? 'Selesai dibaca'
      : 'Belum selesai dibaca';
  });

// ================== INIT ==================
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderBooks();
});