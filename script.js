function goToBooking() {
  window.location.href = "bookingservices.html";
}
const cards = document.querySelectorAll(".service-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    cards.forEach((c) => {
      if (c !== card) c.style.filter = "brightness(0.6)";
    });
  });

  card.addEventListener("mouseleave", () => {
    cards.forEach((c) => {
      c.style.filter = "";
    });
  });
});
