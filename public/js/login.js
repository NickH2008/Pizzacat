function showLogin(event) {
    event.preventDefault();
    document.getElementById("form-boxA").classList.add("active");
    document.getElementById("form-boxB").classList.remove("active");

    document.querySelector(".pizza_container").classList.remove("active");
    togglePizzaImage("B");
    triggerPizzaRotation("left");
}

function showSignup(event) {
    event.preventDefault();
    document.getElementById("form-boxA").classList.remove("active");
    document.getElementById("form-boxB").classList.add("active");

    document.querySelector(".pizza_container").classList.add("active");
    togglePizzaImage("A");
    triggerPizzaRotation("right");
}

function togglePizzaImage(which) {
    const pizzas = document.querySelectorAll(".pizza_container img");
    pizzas.forEach(p => p.classList.remove("active"));

    if (which === "A") {
        pizzas[1].classList.add("active");
    } else {
        pizzas[0].classList.add("active");
    }
}

function triggerPizzaRotation(direction) {
    const activeImg = document.querySelector(".pizza_container img.active");
    activeImg.classList.remove("rotate-left", "rotate-right");

    // Force reflow to restart the animation
    void activeImg.offsetWidth;

    if (direction === "left") {
        activeImg.classList.add("rotate-left");
    } else {
        activeImg.classList.add("rotate-right");
    }
}
