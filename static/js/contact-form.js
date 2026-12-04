const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

if (contactForm && contactFormStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = event.submitter;
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true;
    }
    contactFormStatus.textContent = "";

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: new FormData(contactForm),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Contact form submission failed: ${response.status}`);
      }

      contactForm.reset();
      contactFormStatus.textContent = "Vielen Dank! Deine Nachricht wurde gesendet.";
    } catch (error) {
      console.error("Contact form submission failed", error);
      contactFormStatus.textContent =
        "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.";
    } finally {
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = false;
      }
    }
  });
}
