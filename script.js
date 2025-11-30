let bill = document.querySelector("#numInput");
let btn = document.querySelector("#check");
let res = document.querySelector("#tip");
let total = document.querySelector("#total");
let btn5 = document.querySelector(".tip5");
let btn10 = document.querySelector(".tip10");
let btn15 = document.querySelector(".tip15");
let btn25 = document.querySelector(".tip25");
let btn50 = document.querySelector(".tip50");
let custom = document.querySelector(".custom");
let people = document.querySelector("#peopleInput");
let reset = document.querySelector("#reset");

let tips = [btn5, btn10, btn15, btn25, btn50, custom];

tips.forEach((tip) => {
  tip.addEventListener("click", function b() {
    if (people.value === "" || people.value == 0) {
      alert("Number of people can't be zero or empty");
      people.value = 1;
    }

    if (bill.value === "" || bill.value < 0) {
      alert("Bill amount can't be empty or negative");
      bill.value = 100;
    }
    tips.forEach((t) => {
      t.classList.remove("active");
    });
    tip.classList.add("active");

    res.innerHTML =
      (
        (bill.value *
          (tip === custom
            ? custom.value / 100
            : parseFloat(tip.innerHTML) / 100)) /
        people.value
      ).toFixed(2) + "$";
    total.innerHTML =
      (
        parseFloat(bill.value) / people.value +
        parseFloat(res.innerHTML)
      ).toFixed(2) + "$";

    people.addEventListener("change", b);
  });
});

reset.addEventListener("click", function () {});
