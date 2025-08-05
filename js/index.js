// keypress - не слухає Escape та подібні клавіши
// keydown - слухає всі клавіши

// window.addEventListener('keydown', onClick);

// function onClick(event) {
//     console.log(event.key);
//     console.log(event.code);
// }


const listEl = document.querySelector(".track");
const itemsEl = document.querySelectorAll("li");

window.addEventListener('keydown', (event) => {
    console.log(event.code);

    if (event.code === 'ArrowRight') {
        if (currentIndex < itemsEl.length - 1) {
            currentIndex += 1;
            listEl.style.transform = `translateX(${-currentIndex * 100}%)`
        }
    } else if (event.code === 'ArrowLeft') {
        if (currentIndex > 0) {
            currentIndex -= 1;
            listEl.style.transform = `translateX(${-currentIndex * 100}%)`;
        }
    }
})