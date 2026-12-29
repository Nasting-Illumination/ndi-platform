const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".sr-only").textContent = "Open navigation";
      primaryNav.classList.remove("is-open");
    }
  });
}

const accountTabs = document.querySelectorAll(".account-tab");
const accountForms = document.querySelectorAll(".account-form");

accountTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    accountTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    accountForms.forEach((form) => {
      const selected = form.id === tab.getAttribute("aria-controls");
      form.hidden = !selected;
      form.classList.toggle("is-active", selected);
      form.querySelector(".form-message").textContent = "";
    });
  });
});

accountForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".form-message").textContent =
      "Prototype only: no account was created, signed in, or data saved.";
    form.reset();
  });
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.querySelector(".contact-status").textContent =
      "Demo only: your details were not sent or saved.";
  });
}

document.querySelectorAll(".current-year, #current-year").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
