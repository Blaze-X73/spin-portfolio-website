const header = document.querySelector("header");
const menuBtn = document.querySelector("#menu-btn");
const navLinks = document.querySelector(".nav-links");
const sideBar = document.querySelector(".sidebar");
const navBar = document.querySelector(".navbar");
const sideMenuBtn = document.querySelector("#side-menu-btn");
const sideLinks = document.getElementsByClassName("side-links");

const welcome = document.querySelector(".welcome");
const observeds = document.querySelectorAll("#observeds");
const origin = document.querySelector(".origin");
const nature1 = document.querySelector("#nature1");
const nature2 = document.querySelector("#nature2");

menuBtn.addEventListener("click", () => {
  header.classList.toggle("expanded")
  sideBar.classList.toggle("expanded");
  navBar.classList.toggle("hidden");
});

sideMenuBtn.addEventListener("click", () => {
  header.classList.toggle("expanded")
  sideBar.classList.toggle("expanded");
  navBar.classList.toggle("hidden");
});

for (let i = 0; i < sideLinks.length; i++) {
  const sideLink = sideLinks[i];
  sideLink.addEventListener("click", () => {
    sideBar.classList.remove("expanded");
    navBar.classList.remove("hidden");
  });
}

//Hidden NavBar
{
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    if (lastScrollY < window.scrollY) {
      header.classList.add("nav-hidden");
    } else {
      header.classList.remove("nav-hidden");
    }
    lastScrollY = window.scrollY;
  });
}

const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, 
{
  threshold: 0.4
})

const goldenRatio = document.querySelector("#svg-2");
const st0s = document.querySelectorAll(".st0");
const st1s = document.querySelectorAll(".st1");
const phiFormula = document.querySelector(".phi-formula")

const formulaObserver = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if (entry.isIntersecting) {
      entry.target.classList.add("visible-formula")
    }
  })
}, 
{
  threshold: 0.25
})

st0s.forEach((st0) => formulaObserver.observe(st0));
st1s.forEach((st1) => formulaObserver.observe(st1));


observer.observe(welcome);
observeds.forEach((observed) => observer.observe(observed)) 

