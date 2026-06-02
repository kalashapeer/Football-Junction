/* PAGE SWITCHER */
function showPage(page, btn) {
    document.querySelectorAll("section").forEach(s => s.style.display = "none");
    document.getElementById(page).style.display = "block";

    if (btn) {
        document.querySelectorAll("nav div").forEach(n => n.classList.remove("active"));
        btn.classList.add("active");
    }
}


/* SLIDER */
let index = 0;
function showSlide() {
    const slideBox = document.getElementById("slideBox");
    slideBox.style.transform = `translateX(-${index * 100}%)`;
}

function nextSlide() {
    const total = document.querySelectorAll("#slideBox img").length;
    index = (index + 1) % total;
    showSlide();
}

function prevSlide() {
    const total = document.querySelectorAll("#slideBox img").length;
    index = (index - 1 + total) % total;
    showSlide();
}

setInterval(nextSlide, 4000);


/* LOGIN */
function doLogin() {
    const user = document.getElementById("login-user").value;
    const pass = document.getElementById("login-pass").value;

    if (user.trim() === "" || pass.trim() === "") {
        alert("Enter username & password");
        return;
    }

    document.getElementById("profileName").innerText = user;

    showPage('profile');
}