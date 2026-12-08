const houtschep = document.getElementById('houtschep');
const pizza = document.getElementById('homepizza');

houtschep.style.transform = 'translateX(150vw)';

const durationLeft = 3000;
const durationRight = 5000;
const delayLeft = 50;
const delayRight = 10000;

let pizzaIndex = 0;
const pizzaImages = [
    "/pizzacat/public/Assets/homepizza1.png",
    "/pizzacat/public/Assets/homepizza2.png",
    "/pizzacat/public/Assets/homepizza3.png"
];

function fadeOut(element, duration) {
    element.style.transition = `opacity ${duration / 1000}s ease`;
    element.style.opacity = 0;
}

function fadeIn(element, duration) {
    element.style.transition = `opacity ${duration / 1500}s ease`;
    element.style.opacity = 1;
}

function replacePizza() {
    fadeOut(pizza, 1000);
    setTimeout(() => {
        pizzaIndex = (pizzaIndex + 1) % pizzaImages.length;
        pizza.src = pizzaImages[pizzaIndex];
        pizza.style.transform = 'translateX(0)';
    }, 1000);
}

function animateLeft() {
    houtschep.style.transition = `transform ${durationLeft / 1000}s ease-in-out`;
    houtschep.style.transform = 'translateX(0vw)';
    setTimeout(() => animateRight(), durationLeft + delayLeft);
}

function animateRight() {
    houtschep.style.transition = `transform ${durationRight / 1000}s ease-in-out`;
    houtschep.style.transform = 'translateX(150vw)';
    pizza.style.transition = `transform ${durationRight / 1000}s ease-in-out`;
    pizza.style.transform = 'translateX(150vw)';


    setTimeout(() => {
        replacePizza();

        setTimeout(() => {
            fadeIn(pizza, 4000);
        }, 1000);

        setTimeout(() => {
            animateLeft();
        }, 5000);

    }, durationRight + delayRight - 11500); // The timer for replacing the pizza
}

setTimeout(animateLeft, delayLeft);
