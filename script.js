//array met producten
const producten = [
  { naam: "Muis", prijs: 25 },
  { naam: "Toetsenbord", prijs: 59 },
  { naam: "Monitor", prijs: 199 }
];

//naar json
const jsonString = JSON.stringify(producten);
console.log("JSON:", jsonString);

//terug naar javascript
const terugNaarArray = JSON.parse(jsonString);
console.log("Eerste product:", terugNaarArray[0]);

//prijs berekenen
let totaal = 0;

for (const product of terugNaarArray) {
  totaal += product.prijs;
}

console.log("Totale prijs:", totaal);

//filter dure producten
const duur = terugNaarArray.filter(
  product => product.prijs > 50
);

console.log("Duurder als 50 euro:", duur);

//lijst ophalen
const lijst = document.querySelector("#lijst");

for (const product of terugNaarArray) {
  const li = document.createElement("li");

  //naam en prijs weergeven
  li.textContent =
    product.naam + " - €" + product.prijs;

  lijst.appendChild(li);
}

const eersteEl = document.querySelector("#eerste");
const totaalEl = document.querySelector("#totaal");
const aantalEl = document.querySelector("#aantal");
const duurLijst = document.querySelector("#duurLijst");

//eerste product
eersteEl.textContent =
  "Eerste product: " +
  terugNaarArray[0].naam +
  " (€" +
  terugNaarArray[0].prijs +
  ")";

//totaalprijs
totaalEl.textContent =
  "Totale prijs: €" + totaal;

//aantal producten
aantalEl.textContent =
  "Aantal producten: " +
  terugNaarArray.length;

//duurste producten in lijst

for (const product of duur) {
  const li = document.createElement("li");

  li.textContent =
    product.naam +
    " (€" +
    product.prijs +
    ")";

  duurLijst.appendChild(li);
}

const gemiddelde =
  totaal / terugNaarArray.length;

console.log(
  "Gemiddelde prijs:",
  gemiddelde
);

const gemEl = document.createElement("p");

gemEl.textContent =
  "Gemiddelde prijs: €" +
  gemiddelde.toFixed(2);

document.body.appendChild(gemEl);