
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 4000);

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(r => {
        if (r.getBoundingClientRect().top < window.innerHeight - 100) {
            r.classList.add("show");
        }
    });
});

document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();

    fetch("http://127.0.0.1:5000/submit", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            name: name.value,
            email: email.value,
            message: message.value
        })
    })
    .then(res => res.json())
    .then(data => {
        status.innerText = data.message;
        e.target.reset();
    });
});