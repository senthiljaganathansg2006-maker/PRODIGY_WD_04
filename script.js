document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

window.addEventListener("scroll", () => {
  let sections = document.querySelectorAll("section");
  let scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll("nav ul li a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + sec.id) {
          link.classList.add("active");
        }
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const contactSection = document.getElementById("contact");
  const email = contactSection.querySelector("p").innerText;
  contactSection.addEventListener("click", () => {
    alert("You can reach me at: " + email);
  });
});