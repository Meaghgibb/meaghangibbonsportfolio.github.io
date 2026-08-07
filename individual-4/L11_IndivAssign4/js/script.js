document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelectorAll(".current-year");
  year.forEach(item => item.textContent = new Date().getFullYear());

  const contactForm = document.querySelector("#contact-form");
  const formMessage = document.querySelector("#form-message");
  if (contactForm && formMessage) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.querySelector("#name").value.trim();
      formMessage.textContent = `Thank you, ${name || "candle maker"}! Your message has been received.`;
      formMessage.className = "alert alert-success mt-4";
      formMessage.style.display = "block";
      contactForm.reset();
    });
  }

  const scentButton = document.querySelector("#scent-button");
  const scentResult = document.querySelector("#scent-result");
  if (scentButton && scentResult) {
    const blends = [
      "Lavender + vanilla: soft, calming, and ideal for winding down.",
      "Cedarwood + amber: warm, grounded, and perfect for cozy spaces.",
      "Lemon + rosemary: bright, fresh, and energizing for daytime.",
      "Eucalyptus + mint: crisp, clean, and refreshing.",
      "Orange + cinnamon: cheerful, spicy, and welcoming."
    ];
    scentButton.addEventListener("click", () => {
      scentResult.textContent = blends[Math.floor(Math.random() * blends.length)];
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14 });
    reveals.forEach(item => observer.observe(item));
  } else {
    reveals.forEach(item => item.classList.add("visible"));
  }
});
