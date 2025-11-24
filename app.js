let box = document.getElementById("box");
let knop = document.getElementById("knop");

knop.onclick = function()
{
    box.style.display = "block";
}

let close = document.getElementsByClassName("close")[0];

close.onclick = function()
{
    box.style.display = "none";
}