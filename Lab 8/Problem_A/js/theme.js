// Custom JavaScript for Pantai Permai Resort
document.addEventListener("DOMContentLoaded", function () {
  // Start the Bootstrap hero carousel and enable automatic slide rotation.
  const heroCarouselElement = document.getElementById("heroCarousel");
  if (heroCarouselElement) {
    const heroCarousel = bootstrap.Carousel.getOrCreateInstance(heroCarouselElement, {
      interval: 5000,
      ride: "carousel",
      wrap: true
    });
    heroCarousel.cycle();
  }

  // Behaviour 1: Display the current year in the footer.
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Behaviour 2: Close the mobile navigation menu after a link is selected.
  const navbarMenu = document.getElementById("navbarMenu");
  const navigationLinks = document.querySelectorAll("#navbarMenu .nav-link");

  navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = bootstrap.Collapse.getOrCreateInstance(navbarMenu, {
        toggle: false
      });
      menu.hide();
    });
  });

  // Bootstrap form validation: show invalid feedback or a success alert.
  const bookingForm = document.getElementById("bookingForm");
  const formAlert = document.getElementById("formAlert");

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (bookingForm.checkValidity()) {
      formAlert.classList.remove("d-none");
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    } else {
      formAlert.classList.add("d-none");
      bookingForm.classList.add("was-validated");
    }
  });
});
