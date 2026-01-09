let button = document.querySelector('button');

button.addEventListener("click", (event) => {
    let target = event.target;
    let text = document.getElementById('text');
    text.classList.toggle('red');

});
