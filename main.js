var rows = 3;
var columns = 4;

var currTile = null;
var otherTile = null;

var turns = 0;

var imgOrder = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
];
let imagens = ["4", "8", "9", "2", "3", "6", "5", "1", "12", "10", "11", "7"];

window.onload = function () {
  var imagens = document.querySelectorAll("#tabulerio img");
  for (var i = 0; i < imagens; i++) {
    imagens[i].addEventListener("dragstart", dragStart);
    imagens[i].addEventListener("dragover", dragOver);
    imagens[i].addEventListener("dragenter", dragEnter);
    imagens[i].addEventListener("dragleave", dragLeave);
    imagens[i].addEventListener("drop", dragDrop);
    imagens[i].addEventListener("dragend", dragEnd);
  }
};

function dragStart() {
  currTile = this;
}

function dragOver(e) {
  e.preventDefault();
}

function dragLeave() {}

function dragDrop(e) {
  e.preventDefault();
  otherTile = this;
}

function dragEnd() {
  if (!currTile || !otherTile) {
    return;
  }

  if (!otherTile.src.includes("12.jpg") && !otherTile.src.includes("12")) {
    currTile = null;
    otherTile = null;
    return;
  }

  let currCoords = currTile.id.split("-");
  let r = parseInt(currCoords[0]);
  let c = parseInt(currCoords[1]);

  let otherCoords = otherTile.id.split("-");
  let r2 = parseInt(otherCoords[0]);
  let c2 = parseInt(otherCoords[1]);

  let moveLeft = r == r2 && c2 == c - 1;
  let moveRight = r == r2 && c2 == c + 1;

  let moveUp = c == c2 && r2 == r - 1;
  let moveDown = c == c2 && r2 == r + 1;

  let isAdjacent = moveLeft || moveRight || moveUp || moveDown;

  if (isAdjacent) {
    let currImg = currTile.src;
    let otherImg = otherTile.src;

    currTile.src = otherImg;
    otherTile.src = currImg;

    turns ++;
    document.getElementById("jogadas").innerText = turns;
  }
}
