function grid(){
const rows=parseInt(document.getElementById("rows").value);
const columns=parseInt(document.getElementById("columns").value);
const table=document.createElement("table");
table.border="1";
for(let i=0;i<rows;i++){
    const tr=document.createElement("tr");
    for(let j=0;j<columns;j++){
        const td=document.createElement("td");
        td.style.padding = "10px";
        tr.appendChild(td);
    }
    table.appendChild(tr);
}
document.body.appendChild(table);
}

