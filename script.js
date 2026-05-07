// MOBILE MENU

const menuBtn =
document.querySelector(".mobile-menu");

const navLinks =
document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click", () => {

navLinks.classList.toggle("active");

});

}



// REVIEW FORM

const reviewForm =
document.getElementById("reviewForm");

if(reviewForm){

reviewForm.addEventListener("submit", function(e){

e.preventDefault();

const name =
document.getElementById("reviewName").value;

const review =
document.getElementById("reviewText").value;

const message =
`New Review

Name: ${name}

Review:
${review}`;

window.open(
`https://wa.me/916296530026?text=${encodeURIComponent(message)}`,
"_blank"
);

});

}



// CUSTOM ORDER FORM

const customOrderForm =
document.getElementById("customOrderForm");

if(customOrderForm){

customOrderForm.addEventListener("submit", function(e){

e.preventDefault();

const name =
document.getElementById("name").value;

const phone =
document.getElementById("phone").value;

const product =
document.getElementById("product").value;

const details =
document.getElementById("details").value;

const message =
`Hello ResinBloom!

Custom Order Request

Name: ${name}

Phone: ${phone}

Product: ${product}

Details:
${details}`;

window.open(
`https://wa.me/916296530026?text=${encodeURIComponent(message)}`,
"_blank"
);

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