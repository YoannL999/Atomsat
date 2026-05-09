const caract = document.getElementById("caract");
const boxCaract = document.querySelector(".box__caract");
const schema = document.getElementById("schema");
const boxSchema = document.querySelector(".img__schema_elec");
const presentation1 = document.getElementById("presentation1");
const boxPresentation1 = document.querySelector(".box__presentation1");
const presentation2 = document.getElementById("presentation2");
const boxPresentation2 = document.querySelector(".box__presentation2");

boxCaract.classList.add("hidden");
boxSchema.classList.add("hidden");
boxPresentation1.classList.add("hidden");
boxPresentation2.classList.add("hidden");

caract.addEventListener("click", () => {
    boxCaract.classList.toggle("hidden");
});
schema.addEventListener("click", () => {
    boxSchema.classList.toggle("hidden");
});
presentation1.addEventListener("click", () => {
    boxPresentation1.classList.toggle("hidden");
}
);
presentation2.addEventListener("click", () => {
    boxPresentation2.classList.toggle("hidden");
}
);