import "./_components.js";
import { ModalManager } from "./components/modal.js";
import { FormController } from "./functions/validate-forms.js";

export const modalManager = new ModalManager();

window.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll("[data-js-validate-form], form.cta__form")
    .forEach((form) => {
      new FormController(form, () => {
        modalManager.close();
        modalManager.open("success");
      });
    });
});
