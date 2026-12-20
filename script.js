let slider = document.getElementById("slider");
let peopleText = document.getElementById("people");
let probabilityText = document.getElementById("probability");

function update() {
  let people = slider.value;
  let unique = 1;

  for (let i = 0; i < people; i++) {
    unique = unique * (365 - i) / 365;
  }

  let shared = 1 - unique;

  peopleText.textContent = people;
  probabilityText.textContent = (shared * 100).toFixed(2) + "%";
}

slider.addEventListener("input", update);
update();
