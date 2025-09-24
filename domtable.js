let currentRow = 0;
let currentCol = 0;
let totalRows = 0;
let totalCols = 0;
let table;
const style = document.createElement("style");
style.textContent = `
  table {
    border-collapse: collapse;
    margin-top: 20px;
  }
  td {
    width: 80px;
    height: 80px;
    border: 1px solid black;
    text-align: center;
    vertical-align: middle;
  }
  img {
    width: 50px;
    height: 50px;
  }
  .controls {
    margin-top: 20px;
  }
  .controls button {
    margin: 5px;
    padding: 10px 20px;
  }
`;
document.head.appendChild(style);
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("generateBtn").addEventListener("click", grid);
  document.getElementById("topBtn").addEventListener("click", () => move("up"));
  document.getElementById("bottomBtn").addEventListener("click", () => move("down"));
  document.getElementById("leftBtn").addEventListener("click", () => move("left"));
  document.getElementById("rightBtn").addEventListener("click", () => move("right"));
});

function grid() {
//   const oldTable = document.querySelector("table");
//   if (oldTable) oldTable.remove();

  totalRows = parseInt(document.getElementById("rows").value);
  totalCols = parseInt(document.getElementById("columns").value);

//   if (isNaN(totalRows) || isNaN(totalCols) || totalRows <= 0 || totalCols <= 0) {
//     alert("Enter valid positive numbers.");
//     return;
  

  currentRow = 0;
  currentCol = 0;

  table = document.createElement("table");

  for (let i = 0; i < totalRows; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < totalCols; j++) {
      const td = document.createElement("td");
      td.setAttribute("id", `cell-${i}-${j}`);
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }

  document.body.appendChild(table);

  // 🔽 Always place image in cell (0, 0)
  placeImage(0, 0);
}

function placeImage(row, col) {
  const img = document.createElement("img");
//   img.src = "bubu.png";
img.src="https://nryadav18.github.io/TheBubuGame/assets/bubuWalk.gif"

  document.querySelectorAll("td").forEach(td => td.innerHTML = "");

  const cell = document.getElementById(`cell-${row}-${col}`);
  if (cell) cell.appendChild(img);
}

function move(direction) {
  if (!table) return;

  if (direction === "up" && currentRow > 0) currentRow--;
  else if (direction === "down" && currentRow < totalRows - 1) currentRow++;
  else if (direction === "left" && currentCol > 0) currentCol--;
  else if (direction === "right" && currentCol < totalCols - 1) currentCol++;

  placeImage(currentRow, currentCol);
}
