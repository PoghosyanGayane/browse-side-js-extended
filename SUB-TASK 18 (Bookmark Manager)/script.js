"use strict";
// SUB-TASK 18
// Build a 'Bookmark Manager' web page: 
// add/edit/remove bookmarks (title + url), 
// validate inputs, 
// persist to localStorage, 
// and optionally fetch metadata from an API

const BookmarkList = document.querySelector("ul");

let Bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

function updateLocalStorage(){
    localStorage.setItem("bookmarks", JSON.stringify(Bookmarks))
}

function removeBookmark(title, url){
    Bookmarks = Bookmarks.filter((b) => (b.title !== title && b.url !== url));
}

function changeBookmark(title, newtitle){
    let index = Bookmarks.findIndex((b) => (b.title === title));
    console.log(title);
    Bookmarks[index].title = newtitle;
}

function Bookmark(title, url){
    this.title = title;
    this.url = url;
}

function addBookmark(title, url){
    Bookmarks.push(new Bookmark(title, url));
}

function newBookmarkListItem(title, url){
    const li = document.createElement("li");

    const bookmarkAnchor = document.createElement("a");

    const bookmarkInput = document.createElement("input");
    bookmarkInput.value = title;
    bookmarkInput.dataset.title = title;
    bookmarkInput.disabled = true;
    
    bookmarkAnchor.href = url;
    bookmarkAnchor.dataset.url = url;
    bookmarkAnchor.appendChild(bookmarkInput)

    const bookmarkEditSaveBtn = document.createElement("button");
    bookmarkEditSaveBtn.textContent = "Edit";
    bookmarkEditSaveBtn.addEventListener("click", () => {
        if (bookmarkEditSaveBtn.textContent === "Edit"){
            bookmarkInput.disabled = false;
            bookmarkAnchor.removeAttribute("href");
            bookmarkEditSaveBtn.textContent = "Save";
        }
        else if (bookmarkEditSaveBtn.textContent === "Save"){
            bookmarkInput.disabled = true;
            changeBookmark(bookmarkInput.dataset.title, bookmarkInput.value);
            bookmarkInput.dataset.title = bookmarkInput.value;
            bookmarkAnchor.setAttribute("href", bookmarkAnchor.dataset.url);

            updateLocalStorage();
            bookmarkEditSaveBtn.textContent = "Edit";
            bookmarkAnchor.disabled = false;
        }
    })

    const bookmarkRemoveBtn = document.createElement("button");
    bookmarkRemoveBtn.textContent = "Remove";
    
    li.appendChild(bookmarkAnchor);
    li.appendChild(bookmarkEditSaveBtn);
    li.appendChild(bookmarkRemoveBtn);

    bookmarkRemoveBtn.addEventListener("click", () => {
        li.remove();
        removeBookmark(title, url);
        updateLocalStorage();
    })

    return li;
}

function loadBookmarks() {
    Bookmarks.forEach((bookmark) => {
        const li = newBookmarkListItem(bookmark.title, bookmark.url);
        BookmarkList.appendChild(li);
    });
}

function createNewBookmark() {
    const titleInput = document.getElementById("bookmark-title");
    const urlInput = document.getElementById("bookmark-url");
    
    const title = titleInput.value;
    const url = urlInput.value;

    if (title === "" || url === "")
        return

    if (!isValidUrl(url)) {
        alert("invalid url");
        return;
    }

    addBookmark(title, url);
    const li = newBookmarkListItem(title, url);
    BookmarkList.appendChild(li);
    updateLocalStorage();
    
    titleInput.value = "";
    urlInput.value = "";
} 

const addBtn = document.querySelector("#add");
addBtn.addEventListener("click", createNewBookmark);

loadBookmarks();