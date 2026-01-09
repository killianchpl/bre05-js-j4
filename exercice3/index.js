let buttonHide = document.querySelector('#hide');
let buttonShow = document.querySelector('#show');
let text = document.getElementById('text');

buttonHide.addEventListener("click", (event) => {
    text.style.display = "none";});

buttonShow.addEventListener("click", (event) => {
    text.style.display = "block";
});
