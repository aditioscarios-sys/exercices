const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
    
    // afficher / cacher les liens
    navLinks.classList.toggle("active");

    // changer l’icône
    if (menuIcon.classList.contains("fa-bars")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-times");
    } else {
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
    }

    // changer le background
    if (navLinks.classList.contains("active")) {
        document.body.style.backgroundColor = "gray";
    } else {
        document.body.style.backgroundColor = "white";
    }
});