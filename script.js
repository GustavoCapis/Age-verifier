const birthYear = document.getElementById("birth-year");
const formGender = document.getElementsByName("gender");
const button = document.getElementById("verify-button");
let msg = document.getElementById("msg");
let img = document.getElementById("img");

button.addEventListener("click", click);

function click() {
  let date = new Date();
  let currentYear = date.getFullYear();
  let age = currentYear - Number(birthYear.value);
  let gender = "";
  if (birthYear.value.length == 0 || Number(birthYear.value) > currentYear) {
    alert("[ERROR!] Re-check your data and try again!");
    return;
  }
  if (formGender[0].checked) {
    gender = "male";
  } else if (formGender[1].checked) {
    gender = "female";
  } else {
    alert("[ERROR!] Select a gender!");
    return;
  }
  if (age > 0 && age <= 3) {
    msg.innerHTML = `We detected a ${age} years old baby ${gender === "female" ? "girl" : "boy"}.`;
    img.src = gender === "female" ? "./imgs/babygirl.jpg" : "./imgs/babyboy.jpg";
  } else if (age >= 4 && age <= 11) {
    msg.innerHTML = `We detected a ${age} years old ${gender === "female" ? "girl" : "boy"}.`;
    img.src = gender === "female" ? "./imgs/kidgirl.jpg" : "./imgs/kidboy.jpg";
  } else if (age >= 12 && age <= 17) {
    msg.innerHTML = `We detected a ${age} years old teenage ${gender === "female" ? "girl" : "boy"}.`;
    img.src = gender === "female" ? "./imgs/teengirl.jpg" : "./imgs/teenboy.jpg";
  } else if (age >= 18 && age <= 29) {
    msg.innerHTML = `We detected a ${age} years old young ${gender === "female" ? "woman" : "man"}.`;
    img.src = gender === "female" ? "./imgs/adultwoman.jpg" : "./imgs/adultman.jpg";
  } else if (age >= 30 && age <= 50) {
    msg.innerHTML = `We detected a ${age} years old ${gender === "female" ? "woman" : "man"}.`;
    img.src = gender === "female" ? "./imgs/middle-aged-woman.jpg" : "./imgs/middle-aged-man.jpg";
  } else if (age > 50) {
    msg.innerHTML = `We detected a ${age} years old ${gender === "female" ? "woman" : "man"}.`;
    img.src = gender === "female" ? "./imgs/oldwoman.jpg" : "./imgs/oldman.jpg";
  } else {
    msg.innerHTML = "Invalid age!";
    img.src = "";
  }
}
