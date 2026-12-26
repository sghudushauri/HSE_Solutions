const forms = document.querySelectorAll("form[data-email-form]");

if (forms.length === 0) {
  throw new Error("No email forms were found.");
}

forms.forEach((form) => {
  if (!(form instanceof HTMLFormElement)) {
    throw new Error("An email form is invalid.");
  }

  const recipient = form.dataset.emailRecipient;
  const subjectEnglish = form.dataset.emailSubjectEn;
  const subjectGeorgian = form.dataset.emailSubjectKa;

  if (!recipient || !subjectEnglish || !subjectGeorgian) {
    throw new Error("An email form is missing its recipient or subject.");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isGeorgian = document.documentElement.lang === "ka";
    const subject = isGeorgian ? subjectGeorgian : subjectEnglish;
    const body = [...form.querySelectorAll("input[name], textarea[name]")]
      .map((field) => {
        const label = field.dataset.emailLabel;
        if (!label) {
          throw new Error(`The ${field.name} field is missing its email label.`);
        }
        const value = field.value.trim();
        return value ? `${label}: ${value}` : "";
      })
      .filter(Boolean)
      .join("\n\n");
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
});
