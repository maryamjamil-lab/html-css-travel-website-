// ======= Sticky Navbar =======
const navBar = document.querySelector(".nav-bar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navBar.classList.add("sticky");
  } else {
    navBar.classList.remove("sticky");
  }
});

// ======= Active Menu Highlight on Scroll =======
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".ul-list a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ======= Scroll Reveal Animation =======
const revealElements = document.querySelectorAll(
  ".about, .destination, .tour-pakages, .book-now, .contact-us"
);

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // trigger once on load

// ======= Smooth Scroll for Book Now Button =======
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (btn.textContent.toLowerCase().includes("book")) {
      e.preventDefault();
      document.querySelector("#book-now").scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// ======= Form Validation =======
const bookFormBtn = document.querySelector(".book-now .btn");
bookFormBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const inputs = document.querySelectorAll(".book-now .input-form");
  let valid = true;

  inputs.forEach((input) => {
    if (input.value.trim() === "") {
      input.style.borderColor = "red";
      valid = false;
    } else {
      input.style.borderColor = "green";
    }
  });

  if (valid) {
    alert("Thank you! Your booking request has been submitted.");
    inputs.forEach((i) => (i.value = ""));
  } else {
    alert("Please fill in all fields before submitting.");
  }
});

// ======= Contact Form Validation =======
const contactBtn = document.querySelector(".contact-us .btn");
contactBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const name = document.querySelector(".contact-us .name").value.trim();
  const email = document.querySelector("#mail").value.trim();
  const message = document.querySelector("#area").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending.");
  } else {
    alert("Message sent successfully!");
  }
});

// ======= Back to Top Button =======
const topBtn = document.createElement("button");
topBtn.textContent = "↑";
topBtn.classList.add("top-btn");
document.body.appendChild(topBtn);

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});
// ====== Sign Up Modal Control ======
const signupBtn = document.querySelector(".button"); // top signup button
const modal = document.getElementById("signup-modal");
const closeBtn = document.querySelector(".close-btn");
const signupForm = document.getElementById("signup-form");

// Booking & Contact forms disable by default
const bookingForm = document.querySelector(".booking form");
const contactForm = document.querySelector(".contact form");

// Function to disable form fields
function disableForms() {
  [bookingForm, contactForm].forEach((form) => {
    if (form) {
      form.querySelectorAll("input, textarea, button").forEach((el) => {
        el.disabled = true;
        el.style.opacity = "0.6";
        el.style.cursor = "not-allowed";
      });
    }
  });
}

// Function to enable form fields
function enableForms() {
  [bookingForm, contactForm].forEach((form) => {
    if (form) {
      form.querySelectorAll("input, textarea, button").forEach((el) => {
        el.disabled = false;
        el.style.opacity = "1";
        el.style.cursor = "auto";
      });
    }
  });
}

// Check if user already signed up (localStorage)
if (!localStorage.getItem("userSignedUp")) {
  modal.style.display = "flex";
  disableForms();
} else {
  enableForms();
}

// When "Sign Up" button is clicked (navbar button)
signupBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close when clicking outside modal
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Handle sign up form
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value.trim();

  if (!name || !email || !password) {
    alert("Please fill in all fields!");
  } else {
    // Save signup in localStorage
    localStorage.setItem("userSignedUp", "true");
    alert(`Welcome, ${name}! You can now explore and book.`);

    modal.style.display = "none";
    enableForms();
  }
});
if (localStorage.getItem("userSignedUp")) {
  console.log("Welcome back! You’re already signed up.");
}

