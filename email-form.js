const forms = document.querySelectorAll("form[data-web3forms]");

if (forms.length === 0) {
  throw new Error("No Web3Forms forms were found.");
}

forms.forEach((form) => {
  if (!(form instanceof HTMLFormElement)) {
    throw new Error("A Web3Forms form is invalid.");
  }

  const endpoint = form.dataset.web3forms;
  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector('button[type="submit"]');

  if (!endpoint || !(status instanceof HTMLElement) || !(submitButton instanceof HTMLButtonElement)) {
    throw new Error("A Web3Forms form is missing its endpoint, status, or submit button.");
  }

  let isSubmitting = false;
  const isGeorgian = document.documentElement.lang === "ka";
  const validationErrors = new Map();

  if (isGeorgian) {
    form.noValidate = true;
    const requiredFields = form.querySelectorAll("input[required], textarea[required]");
    requiredFields.forEach((field) => {
      const error = document.createElement("span");
      error.className = "form-field-error";
      error.id = `${form.id}-${field.name}-error`;
      error.setAttribute("aria-live", "polite");
      field.closest("label").append(error);
      validationErrors.set(field, error);

      const updateValidationMessage = () => {
        if (field.validity.valueMissing) {
          field.setCustomValidity("გთხოვთ, შეავსოთ ეს ველი.");
        } else if (field instanceof HTMLInputElement && field.type === "email" && field.validity.typeMismatch) {
          field.setCustomValidity("გთხოვთ, შეიყვანოთ ელფოსტის სწორი მისამართი.");
        } else {
          field.setCustomValidity("");
        }

        if (field.getAttribute("aria-invalid") === "true") {
          if (field.validity.valid) {
            field.removeAttribute("aria-invalid");
            field.removeAttribute("aria-describedby");
            error.textContent = "";
          } else {
            error.textContent = field.validationMessage;
          }
        }
      };

      field.addEventListener("input", updateValidationMessage);
      field.addEventListener("change", updateValidationMessage);
      field.addEventListener("input", () => {
        if (form.checkValidity() && status.dataset.state === "error") {
          status.removeAttribute("data-state");
          status.textContent = "";
        }
      });
      updateValidationMessage();
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      let firstInvalidField;
      validationErrors.forEach((error, field) => {
        if (field.validity.valid) {
          error.textContent = "";
          field.removeAttribute("aria-invalid");
          field.removeAttribute("aria-describedby");
          return;
        }

        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", error.id);
        error.textContent = field.validationMessage;
        firstInvalidField = firstInvalidField || field;
      });

      const invalidField = firstInvalidField || form.querySelector(":invalid");
      if (invalidField instanceof HTMLElement) {
        status.removeAttribute("data-state");
        status.textContent = "";
        invalidField.focus();
      }
      return;
    }

    if (isSubmitting) {
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    status.dataset.state = "pending";
    status.textContent = isGeorgian ? "იგზავნება..." : "Sending...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        status.dataset.state = "error";
        const providerMessage = typeof result.message === "string"
          ? result.message
          : result.body && typeof result.body.message === "string"
            ? result.body.message
            : typeof result.error === "string"
              ? result.error
              : `HTTP ${response.status}`;
        status.textContent = isGeorgian
          ? `ფორმის გაგზავნა ვერ მოხერხდა (${providerMessage}). სცადეთ მოგვიანებით ან მოგვწერეთ ელფოსტაზე.`
          : `Your submission could not be sent (${providerMessage}). Please try again later or email us directly.`;
        return;
      }

      form.reset();
      status.dataset.state = "success";
      status.textContent = isGeorgian
        ? "მონაცემები წარმატებით გაიგზავნა. გმადლობთ!"
        : "Your information was sent successfully. Thank you!";
    } catch (error) {
      console.error("Web3Forms submission failed.", error);
      status.dataset.state = "error";
      status.textContent = isGeorgian
        ? "ფორმის გაგზავნა ვერ მოხერხდა. შეამოწმეთ ინტერნეტკავშირი ან მოგვწერეთ ელფოსტაზე."
        : "Your submission could not be sent. Check your connection or email us directly.";
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
    }
  });
});
