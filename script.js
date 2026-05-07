// MOBILE MENU

document.addEventListener("DOMContentLoaded", function(){

const mobileMenu =
document.querySelector(".mobile-menu");

const navLinks =
document.querySelector(".nav-links");

if(mobileMenu && navLinks){

mobileMenu.addEventListener("click", function(){

navLinks.classList.toggle("active");

});

}

});



// SEARCH PRODUCTS

const searchInput =
document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", () => {

const value =
searchInput.value.toLowerCase();

const cards =
document.querySelectorAll(".product-card");

cards.forEach(card => {

const name =
card.dataset.name.toLowerCase();

if(name.includes(value)){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

});

}



// SORT PRODUCTS

const sortPrice =
document.getElementById("sortPrice");

if(sortPrice){

sortPrice.addEventListener("change", () => {

const grid =
document.querySelector(".products-grid");

const cards =
Array.from(document.querySelectorAll(".product-card"));

if(sortPrice.value === "low-high"){

cards.sort((a,b) => {

return a.dataset.price - b.dataset.price;

});

}

if(sortPrice.value === "high-low"){

cards.sort((a,b) => {

return b.dataset.price - a.dataset.price;

});

}

cards.forEach(card => {

grid.appendChild(card);

});

});

}