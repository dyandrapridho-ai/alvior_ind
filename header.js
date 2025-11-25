let header = document.getElementById("header");
let title = document.querySelector(".title");
let menuItems = document.querySelectorAll(".menu li a");
let floatingBtn = document.getElementById("floating-button");

function ubahWarnaHeader() {
  if (window.scrollY > 0) {
    header.style.backgroundColor = "black";
    header.style.borderBottom = "1px solid black";
    title.style.color = "white";
    menuItems.forEach((i) => (i.style.color = "white"));
  } else {
    header.style.backgroundColor = "white";
    header.style.borderBottom = "1px solid #e5e5e5";
    title.style.color = "black";
    menuItems.forEach((i) => (i.style.color = "black"));
  }
}

function showOrHideFloatingButton() {
  floatingBtn.style.display = window.scrollY > 0 ? "flex" : "none";
}

floatingBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    let target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

let menuBars = document.getElementById("menu-bars");
let sidebar = document.getElementById("sidebar-responsive");
let closeSidebar = document.getElementById("close-sidebar");

menuBars.addEventListener("click", () => {
  sidebar.style.display = "flex";
  setTimeout(() => sidebar.classList.add("active"), 10);
  menuBars.style.display = "none";
});

closeSidebar.addEventListener("click", () => {
  sidebar.classList.remove("active");
  setTimeout(() => (sidebar.style.display = "none"), 300);
  menuBars.style.display = "block";
});

window.addEventListener("scroll", () => {
  ubahWarnaHeader();
  showOrHideFloatingButton();
});
