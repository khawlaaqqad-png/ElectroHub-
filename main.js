var mydiv = document.querySelector(".container");
mydiv.style.display = "none";

function display(container){
    document.querySelector(".container").style.display = "flex";
}

function change(button){
    button.style.backgroundColor = "yellow";
    button.innerText = "Add"
}