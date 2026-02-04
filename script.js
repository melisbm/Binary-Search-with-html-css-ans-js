let inputNumber = Number(prompt("How long: "));

function displayNumbers() {
    const cells = document.createElement("div");
    cells.id = "cells";
    document.body.appendChild(cells);

    for (let i = 1; i <= inputNumber; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.id = "cell" + i;

        const number = document.createElement("p");
        number.textContent = i;

        cell.appendChild(number);
        cells.appendChild(cell);
    }
}

function getTextBoxNum(){
    return Number(document.getElementById("box").value);
}

let low = 1;
let high = inputNumber;
let mid = Math.floor((low + high) / 2);

function reload(numToFind){

    for(let i = 1; i <= inputNumber; i++){
        document.getElementById("cell" + i).style.backgroundColor = "";
    }

    if(numToFind == mid){
        const cell = document.getElementById("cell" + mid);
        cell.style.backgroundColor = "green";
        return;
    }
    else if(numToFind > mid){
        low = mid + 1;
    }
    else{
        high = mid - 1;
    }

    mid = Math.floor((low + high) / 2);

    for(let i = 1; i <= inputNumber; i++){
        const cell = document.getElementById("cell" + i);
        if(i == mid){
            cell.style.backgroundColor = "yellow";
        }
        else if(i < low || i > high){
            
            cell.style.backgroundColor = "grey";
        }
    }
}


displayNumbers();

document.querySelector("button").addEventListener("click", function(){ reload(getTextBoxNum()) });
