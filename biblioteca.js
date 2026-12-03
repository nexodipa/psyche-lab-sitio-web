"use strict";
document.querySelectorAll(".quiz").forEach((quiz) => {
  const choices = [...quiz.querySelectorAll("button[data-feedback]")];
  choices.forEach((button) => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
      quiz.querySelector(".response").textContent = button.dataset.feedback;
    });
  });
});
const notes = {
  1: "El potencial de acción llega al terminal y abre canales de calcio dependientes de voltaje.",
  2: "La entrada de calcio favorece la fusión de vesículas. El neurotransmisor se libera a la hendidura sináptica.",
  3: "El neurotransmisor se une a receptores. La respuesta depende del receptor y de la célula; no siempre es excitadora."
};
const steps = [...document.querySelectorAll("button[data-step]")];
steps.forEach((button) => button.addEventListener("click", () => {
  const step = button.dataset.step;
  document.querySelector("[data-synapse]").dataset.step = step;
  document.getElementById("stage-note").textContent = notes[step];
  steps.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
}));
