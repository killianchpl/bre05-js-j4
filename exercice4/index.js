let tab1 = document.querySelector('#tab-1');
let tab2 = document.querySelector('#tab-2');
let tab3 = document.querySelector('#tab-3');

let content1 = document.querySelector('#tab-1-content');
let content2 = document.querySelector('#tab-2-content');
let content3 = document.querySelector('#tab-3-content');

tab1.addEventListener("click", (event) => {
    content1.style.display = "block"
    content2.style.display = "none"
    content3.style.display = "none"

});



tab2.addEventListener("click", (event) => {
    content1.style.display = "none"
    content2.style.display = "block"
    content3.style.display = "none"

});


tab3.addEventListener("click", (event) => {
    content1.style.display = "none"
    content2.style.display = "none"
    content3.style.display = "block"

});
