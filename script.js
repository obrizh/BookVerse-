function showMessage() {
    alert("Welcome to BookVerse! Happy Reading!");
}

function showTip() {
    document.getElementById("tip").innerHTML =
        "Read a few pages every day to build a reading habit!";
}

function showBook() {
    let books = [
        "And Then There Were None by Agatha Christie",
        "Pride and Prejudice by Jane Austen",
        "The Lord of The Rings by J.R.R. Tolkien",
        "A Tale of Two Cities by Charles Dickens"
    ];

    let randomIndex = Math.floor(Math.random() * books.length);

    document.getElementById("recommendation").innerHTML = books[randomIndex];
}

function searchBooks() {
    let book = document.getElementById("searchBook").value;

    if (book == "") {
        document.getElementById("searchResult").innerHTML =
            "Please enter a book title.";
    } else {
        document.getElementById("searchResult").innerHTML =
            "You searched for: " + book;
    }
}
