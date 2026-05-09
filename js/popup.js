const popupBackground = document.querySelector(".popupBackground")
const schemaElec1 = document.getElementById("img__schema_elec1")
const schemaElec2 = document.getElementById("img__schema_elec2")

const popup1 = document.querySelector(".popup1")
const popup2 = document.querySelector(".popup2")

// ouvrir popup 1
schemaElec1.addEventListener("click", () => {
    popupBackground.classList.add("active")
    popup1.classList.add("active")
    popup2.classList.remove("active")
})

// ouvrir popup 2
schemaElec2.addEventListener("click", () => {
    popupBackground.classList.add("active")
    popup2.classList.add("active")
    popup1.classList.remove("active")
})

// fermer
popupBackground.addEventListener("click", (e) => {
    if (e.target === popupBackground) {
        popupBackground.classList.remove("active")
        popup1.classList.remove("active")
        popup2.classList.remove("active")
    }
})