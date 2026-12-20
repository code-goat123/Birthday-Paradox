let slider = document.getElementById("slider");
let peopleText = document.getElementById("people");
let probabilityText = document.getElementById("probability");
let pairsText = document.getElementById("pairs");

function update() {
  let people = slider.value;
  let unique = 1;

  for (let i = 0; i < people; i++) {
    unique = unique * (365 - i) / 365;
  }

  let shared = 1 - unique;

  peopleText.textContent = people;
  probabilityText.textContent = (shared * 100).toFixed(2) + "%";
  pairsText.textContent = people * (people - 1) / 2;
}

slider.addEventListener("input", update);
update();

let names = [
  "James", "Michael", "John", "Robert", "David", "William", "Richard", "Joseph", "Thomas", "Christopher",
  "Charles", "Daniel", "Matthew", "Anthony", "Mark", "Steven", "Andrew", "Donald", "Joshua", "Paul",
  "Kevin", "Kenneth", "Brian", "Timothy", "Ronald",
  "Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Karen", "Sarah",
  "Lisa", "Nancy", "Sandra", "Ashley", "Emily", "Kimberly", "Michelle", "Donna", "Margaret", "Carol",
  "Betty", "Amanda", "Melissa", "Deborah", "Stephanie"
];

let room = document.getElementById("room");
let button = document.getElementById("new-room");
let yourBirthday = document.getElementById("your-birthday");
let triedText = document.getElementById("tried");
let matchedText = document.getElementById("matched");
let youMatchedText = document.getElementById("you-matched");

let tried = 0;
let matched = 0;
let youMatched = 0;

function makeRoom() {
  let yourDateText = "";
  if (yourBirthday.value != "") {
    let parts = yourBirthday.value.split("-");
    let yourDate = new Date(2025, parts[1] - 1, parts[2]);
    yourDateText = yourDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  let foundMatch = false;
  let foundYou = false;

  let birthdays = [];
  for (let i = 0; i < 23; i++) {
    birthdays.push(Math.floor(Math.random() * 365));
  }

  let namesLeft = names.slice();
  room.innerHTML = "";

  for (let i = 0; i < 23; i++) {
    let randomSpot = Math.floor(Math.random() * namesLeft.length);
    let name = namesLeft.splice(randomSpot, 1);

    let date = new Date(2025, 0, birthdays[i] + 1);
    let dateText = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

    let box = document.createElement("div");
    box.className = "person";
    box.innerHTML = "<small>" + name + "</small><br>" + dateText;

    let sameBirthday = 0;
    for (let j = 0; j < 23; j++) {
      if (birthdays[j] == birthdays[i]) {
        sameBirthday = sameBirthday + 1;
      }
    }
    if (sameBirthday > 1) {
      box.className = "person match";
      foundMatch = true;
    }

    if (dateText == yourDateText) {
      box.className = "person you";
      foundYou = true;
    }

    room.appendChild(box);
  }

  tried = tried + 1;
  if (foundMatch) {
    matched = matched + 1;
  }
  if (foundYou) {
    youMatched = youMatched + 1;
  }

  triedText.textContent = tried;
  matchedText.textContent = matched;
  youMatchedText.textContent = youMatched;
}

button.addEventListener("click", makeRoom);
yourBirthday.addEventListener("change", makeRoom);
makeRoom();
