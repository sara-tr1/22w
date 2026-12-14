const trip = document.getElementById("trip");
const people = document.getElementById("people");
const prices = {Erbil:100, Baku:250, Beirut:200};

const selected = new URLSearchParams(location.search).get("trip");
if (Object.keys(prices).includes(selected)) trip.value = selected;

function calculate() {
  const total = prices[trip.value] * Number(people.value);
  document.getElementById("total").textContent = "Total: $" + total;
}

trip.onchange = calculate;
people.oninput = calculate;
calculate();

document.getElementById("booking").onsubmit = function(e) {
  e.preventDefault();
  alert("Demo booking confirmed!\nDestination: " + trip.value
  + "\nPassengers: " + people.value);
};