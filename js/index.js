// // keypress - не слухає Escape та подібні клавіши
// // keydown - слухає всі клавіши

// // window.addEventListener('keydown', onClick);

// // function onClick(event) {
// //     console.log(event.key);
// //     console.log(event.code);
// // }


// const listEl = document.querySelector(".track");
// const itemsEl = document.querySelectorAll("li");

// window.addEventListener('keydown', (event) => {
//     console.log(event.code);

//     if (event.code === 'ArrowRight') {
//         if (currentIndex < itemsEl.length - 1) {
//             currentIndex += 1;
//             listEl.style.transform = `translateX(${-currentIndex * 100}%)`
//         }
//     } else if (event.code === 'ArrowLeft') {
//         if (currentIndex > 0) {
//             currentIndex -= 1;
//             listEl.style.transform = `translateX(${-currentIndex * 100}%)`;
//         }
//     }
// })






// ==============================================
//                   Урок 2
// ==============================================

// const spanXEl = document.querySelector('.spanX');

// const spanYEl = document.querySelector('.spanY');

// console.log(spanXEl);
// console.log(spanYEl);

// window.addEventListener('mousemove', onMouseMove);

// function onMouseMove(event) {
//     console.log(event);

//     // X - ліво, право
//     // Y - вверх, вниз

//     console.log(event.clientX); // Координата X відносно viewport
//     console.log(event.clientY); // Координата Y відносно viewport

//     spanXEl.textContent = `Координата ${event.clientX}X`;

//     spanYEl.textContent = `Координата ${event.clientY}Y`;
// }





const boxEl = document.querySelector('.box')
boxEl.style.position = "absolute";

let isMoving = false;

boxEl.addEventListener('click', onClick)

function onClick() {
    if(!isMoving) {
        window.addEventListener('mousemove', onMouseMove)
        isMoving = true;
        console.log(isMoving);
        
    } else {
        window.removeEventListener('mousemove', onMouseMove)
        isMoving = false;
        console.log(isMoving);
        
    }
}


function onMouseMove(event) {
    const x = event.clientX;
    const y = event.clientY;
    boxEl.style.top = y + 'px';
    boxEl.style.left = x + 'px';
    
    if(x > 500) {
        boxEl.style.backgroundColor = 'red';
        boxEl.style.borderRadius = '50%';
        boxEl.style.transform = 'scale(1)';
    } else if(x < 500) {
        boxEl.style.backgroundColor = 'darkcyan';
        boxEl.style.borderRadius = '0%';
        boxEl.style.transform = 'scale(0.5)';
    } if(x > 1000) {
        boxEl.style.backgroundColor = 'purple';
        boxEl.style.borderRadius = '25%';
        boxEl.style.transform = 'scale(2)';
    }
    
}