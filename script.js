//toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
     menuIcon.classList.toggle('bx-x');
     navbar.classList.toggle('active');
};


// Scroll Section Active Links
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("active");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("active");
      });
    }
  });


  // Sticky Navbar
  let header = document.querySelector("header");

  header.classList.toggle("sticky", window.scrollY > 100);

  // Remove toggle icon and navbar when click navbar link (Scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

};

const form = document.querySelector(".contact-form");

form.addEventListener("submit", async function (e) {
  e.preventDefault(); // prevent default form submit

  const data = {
    name: form.querySelector('input[placeholder="Your Name"]').value,
    email: form.querySelector('input[placeholder="your-name@example.com"]').value,
    mobile: form.querySelector('input[placeholder="Mobile Number"]').value,
    subject: form.querySelector('input[placeholder="Email Subject"]').value,
    message: form.querySelector('textarea').value
  };

  try {
    const response = await fetch("https://formspree.io/f/mwpqjeao", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      alert("Thank you for your message!");
      form.reset();
    } else {
      alert("Oops! Something went wrong.");
      console.log(result);
    }
  } catch (error) {
    console.error(error);
    alert("Error submitting form.");
  }
});

//scroll reveal
ScrollReveal({
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.hero-content, .section-title', {origin : 'top'});
ScrollReveal().reveal('.hero-img, .skills-container, projects-box, .contact form', {origin : 'bottom'});
ScrollReveal().reveal('.hero-content h1, .about-img', {origin : 'left'});
ScrollReveal().reveal('.hero-content p, .about-content', {origin : 'right'});

// Typed JS
// Typed JS
const typed = new Typed('.multiple-text', {
    strings: ['Frontend Developer', 'Data Science Enthusiast', 'Java Programmer'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

