const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
const closeMenu = document.querySelector(".close-menu");
const backdrop = document.querySelector(".backdrop-overlay");

hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
    backdrop.classList.toggle("active");
    document.body.style.overflow = "hidden";
})

closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
})

document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) &&
        !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove("active");
        backdrop.classList.remove("active");
        document.body.style.overflow = "";
    }
})

window.addEventListener("resize", () => {
    if (innerWidth >= 768) {
        mobileMenu.classList.remove("active");
        backdrop.classList.remove("active");
        document.body.style.overflow = "";
    }
})

const skillsContainer = document.querySelector(".skills");
const viewAllBtn = document.querySelector(".view-all-btn");

skillsContainer.classList.add("collapsed");

viewAllBtn.addEventListener("click", () => {
  const isCollapsed = skillsContainer.classList.toggle("collapsed");
  viewAllBtn.textContent = isCollapsed ? "View All" : "Show Less";
});
