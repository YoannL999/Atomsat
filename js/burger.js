const burger = document.getElementById("header__burger");
const nav = document.getElementById("header__nav");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");    
    nav.classList.toggle("active");
});