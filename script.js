let registrations = [];

const form = document.getElementById("form");
const list = document.getElementById("list");
const search = document.getElementById("search");

// Afficher les inscriptions
function display() {
  list.innerHTML = "";

  registrations.forEach(function (person, index) {
    let tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${person.name}</td>
            <td>${person.age}</td>
            <td>${person.activity}</td>
            <td>${person.date}</td>
            <td><button onclick="removePerson(${index})">Supprimer</button></td>
        `;

    list.appendChild(tr);
  });

  document.getElementById("total").textContent = registrations.length;
}

// Ajouter une inscription
form.onsubmit = function (event) {
  event.preventDefault();

  let person = {
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    activity: document.getElementById("activity").value,
    date: new Date().toLocaleDateString(),
  };

  registrations.push(person);

  localStorage.setItem("registrations", JSON.stringify(registrations));

  display();
  form.reset();
};

// Supprimer
function removePerson(index) {
  registrations.splice(index, 1);

  localStorage.setItem("registrations", JSON.stringify(registrations));

  display();
}

// Rechercher
search.oninput = function () {
  let word = search.value.toLowerCase();

  let result = registrations.filter(function (person) {
    return person.name.toLowerCase().includes(word);
  });

  list.innerHTML = "";

  result.forEach(function (person, index) {
    let tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${person.name}</td>
            <td>${person.age}</td>
            <td>${person.activity}</td>
            <td>${person.date}</td>
            <td><button onclick="removePerson(${registrations.indexOf(person)})">Supprimer</button></td>
        `;

    list.appendChild(tr);
  });
};

// Charger les anciennes inscriptions
registrations = JSON.parse(localStorage.getItem("registrations")) || [];

display();
