// Get all major page sections
let mainPage = document.querySelector(".main");
let blog = document.querySelector(".trends");
let trend = document.querySelector(".trend");
let trendSec = document.getElementById("trendSec");
let contact = document.querySelector(".contact");
let about = document.querySelector(".about");
let cart = document.querySelector(".cart");
let navLinks = document.getElementById("nav-links");
let menuIcon = document.getElementById("menu-icon");
let newImg = document.getElementById("newImg");
let backBtn = document.querySelector(".back");

// Array of all page sections to easily manage their visibility
const sections = [mainPage, trend, trendSec, blog, about, contact, cart];

// Function to reset all link colors to black
function resetNavColors() {
  const navItems = document.querySelectorAll("#nav-links a");
  navItems.forEach((item) => {
    item.style.color = "black";
  });
}

// Function to hide all sections
function hideAllSections() {
  sections.forEach((section) => {
    if (section) {
      // Ensure the section exists before trying to hide it
      section.style.display = "none";
    }
  });
}

// Function to handle navigation and styling
function navigateTo(targetId, navLinkId) {
  // Hide all sections first
  hideAllSections();

  // Show the target sections
  switch (targetId) {
    case "home":
      mainPage.style.display = "flex";
      trend.style.display = "block";
      trendSec.style.display = "block";
      blog.style.display = "block";
      document.querySelector(".letter").style.display = "flex";
      document.querySelector(".footer").style.display = "flex";
      break;
    case "shop":
      trend.style.display = "block";
      trendSec.style.display = "block";
      document.querySelector(".letter").style.display = "flex";
      document.querySelector(".footer").style.display = "flex";
      break;
    case "blog":
      blog.style.display = "block";
      document.querySelector(".letter").style.display = "flex";
      document.querySelector(".footer").style.display = "flex";
      break;
    case "about":
      about.style.display = "block";
      document.querySelector(".letter").style.display = "flex";
      document.querySelector(".footer").style.display = "flex";
      break;
    case "contact":
      contact.style.display = "block";
      document.querySelector(".letter").style.display = "flex";
      document.querySelector(".footer").style.display = "flex";
      break;
    case "cart":
      cart.style.display = "flex";
      document.querySelector(".letter").style.display = "none";
      document.querySelector(".footer").style.display = "none";
      break;
  }

  // Reset all nav link colors and set the active one to red
  resetNavColors();
  if (navLinkId) {
    document.getElementById(navLinkId).style.color = "red";
  }

  // Close mobile menu after navigation
  navLinks.classList.remove("active");
}

// Function to handle navigation from the navbar
function homes() {
  navigateTo("home", "home");
}

function shops() {
  navigateTo("shop", "shop");
}

function blogs() {
  navigateTo("blog", "blog");
}

function abouts() {
  navigateTo("about", "about");
}

function contacts() {
  navigateTo("contact", "contact");
}

// Function to show the product details in the cart section
function show(img) {
  newImg.src = img.src;
  // Hide main page content
  mainPage.style.display = "none";
  trend.style.display = "none";
  trendSec.style.display = "none";
  blog.style.display = "none";
  about.style.display = "none";
  contact.style.display = "none";
  document.querySelector(".letter").style.display = "none";
  document.querySelector(".footer").style.display = "none";

  // Show the cart section
  cart.style.display = "flex";

  // Reset nav link colors and remove active state
  resetNavColors();
  navLinks.classList.remove("active");
}

// Function to handle "Add to Cart"
function addcart() {
  alert("Item added to cart!");
  location.reload(); // Reloads the page to go back to the default view
}

// Event listener for the "Back" button in the cart
backBtn.addEventListener("click", () => {
  navigateTo("home", "home"); // Navigate back to the home page
});

// Event listener for the mobile menu icon
menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
