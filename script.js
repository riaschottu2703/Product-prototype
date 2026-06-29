const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {

document.body.classList.toggle("dark");

themeBtn.textContent =
document.body.classList.contains("dark")
? "☀️"
: "🌙";

};

let cart = 0;

const count = document.getElementById("cartCount");

document.querySelectorAll(".addCart").forEach(button => {

button.addEventListener("click", () => {

cart++;

count.textContent = cart;

button.textContent = "Added ✓";

setTimeout(() => {
button.textContent = "Add to Cart";
},1000);

});

});

document.querySelector("form").addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thanks for subscribing!");

e.target.reset();

});