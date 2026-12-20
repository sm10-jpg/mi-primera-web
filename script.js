// COMPANY CONTACT SETTINGS

const PHONE = "";
const WHATSAPP = "";

// Enter telephone number including +34.
// Enter WhatsApp number including 34 without +.

document.addEventListener("DOMContentLoaded", () => {

  const validPhone = /^\+[1-9]\d{7,14}$/.test(PHONE);
  const validWhatsApp = /^[1-9]\d{7,14}$/.test(WHATSAPP);

  document.querySelectorAll("[data-phone]").forEach(link => {

    if (validPhone) {
      link.href = "tel:" + PHONE;
    } else {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("Telephone number has not been configured.");
      });
    }

  });

  document.querySelectorAll("[data-whatsapp]").forEach(link => {

    if (validWhatsApp) {
      link.href = "https://wa.me/" + WHATSAPP +
        "?text=" + encodeURIComponent(
          "Hello, I would like a vehicle glass quote."
        );
    } else {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("WhatsApp has not been configured.");
      });
    }

  });

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("quote-form");

  if (form) {

    form.addEventListener("submit", event => {

      event.preventDefault();

      if (!validWhatsApp) {
        alert("WhatsApp has not been configured.");
        return;
      }

      const postcode = document.getElementById("postcode").value;
      const vehicle = document.getElementById("vehicle").value;
      const service = document.getElementById("service").value;

      const message =
        "Hello, I would like a quote.\n\n" +
        "Postcode: " + postcode + "\n" +
        "Vehicle: " + vehicle + "\n" +
        "Required service: " + service;

      const url =
        "https://wa.me/" + WHATSAPP +
        "?text=" + encodeURIComponent(message);

      window.location.href = url;

    });

  }

});
