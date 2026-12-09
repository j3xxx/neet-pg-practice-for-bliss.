import {filterSubjects} from "./catalog.mjs";
const search = document.getElementById("search");
const grid = document.getElementById("subjects");
const count = document.getElementById("count");
const selection = document.getElementById("selection");
let selected = "";
function render() {
  const results = filterSubjects(search.value);
  count.textContent = results.length + " subjects";
  grid.replaceChildren(...results.map(subject => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = subject;
    button.setAttribute("aria-pressed", String(subject === selected));
    button.addEventListener("click", () => {
      selected = subject;
      selection.textContent = subject + " selected. Practice will be enabled after content clearance.";
      for (const child of grid.children) child.setAttribute("aria-pressed", String(child.textContent === selected));
    });
    return button;
  }));
}
search.addEventListener("input", render);
render();
