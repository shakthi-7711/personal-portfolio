
// Welcome message in browser console
console.log("Welcome to my Personal Portfolio!");

// Navigation link click message
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigation: " + link.textContent);
    });
});

// Button interaction
const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", () => {
    console.log("Welcome! Explore my portfolio.");
});
