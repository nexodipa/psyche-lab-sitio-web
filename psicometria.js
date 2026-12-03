"use strict";
const input = document.getElementById("reliability");
const relOutput = document.getElementById("r-display");
const semOutput = document.getElementById("sem-display");
const meter = document.getElementById("error-meter");
const format = new Intl.NumberFormat("es-EC",{minimumFractionDigits:2,maximumFractionDigits:2});
function renderPrecision() {
  const r = Number(input.value);
  const eem = 10 * Math.sqrt(1-r);
  relOutput.value = format.format(r);
  semOutput.value = format.format(eem);
  input.setAttribute("aria-valuetext", format.format(r));
  meter.value = eem;
}
input.addEventListener("input",renderPrecision);
document.querySelectorAll(".preset").forEach((button)=>button.addEventListener("click",()=>{
  input.value=button.dataset.r;
  renderPrecision();
}));
renderPrecision();
