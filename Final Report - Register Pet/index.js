// Salon object
const salon = {
  name: "Pepé Le Pew Pet Salon",
  phone: "123-456-7890",
  address: {
    street: "123 Main St",
    city: "San Diego",
    state: "CA",
  },
  pets: [],
};

// Pet constructor
function Pet(name, age, gender, breed, service, color) {
  this.name = name;
  this.age = age;
  this.gender = gender;
  this.breed = breed;
  this.service = service;
  this.color = color;
}

// Preloaded pets
const pet1 = new Pet("Mary", 7, "Female", "Labrador", "Guide Dog", "Yellow");
const pet2 = new Pet("Ringo", 3, "Male", "Boxer", "Hearing Dog", "Brown");
const pet3 = new Pet("Moose", 5, "Male", "German Shepherd", "Service Dog", "Black");

salon.pets.push(pet1, pet2, pet3);

// Function to create and append a pet card
function displayPetCard(pet) {
  const petCards = document.getElementById("petCards");

  // Create card column div
  const col = document.createElement("div");
  col.className = "col";

  // Create card div
  const card = document.createElement("div");
  card.className = "card h-100";

  // Card body
  const cardBody = document.createElement("div");
  cardBody.className = "card-body";

  // Card title
  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = pet.name;

  // Card text
  const text = document.createElement("p");
  text.className = "card-text";
  text.innerHTML = `
    <strong>Age:</strong> ${pet.age}<br>
    <strong>Gender:</strong> ${pet.gender}<br>
    <strong>Breed:</strong> ${pet.breed}<br>
    <strong>Service:</strong> ${pet.service}<br>
    <strong>Color:</strong> ${pet.color}
  `;

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.className = "btn btn-danger btn-sm";
  delBtn.textContent = "Delete";
  delBtn.onclick = function () {
    deletePet(pet.name);
  };

  // Assemble card
  cardBody.appendChild(title);
  cardBody.appendChild(text);
  cardBody.appendChild(delBtn);
  card.appendChild(cardBody);
  col.appendChild(card);

  // Add card to petCards container
  petCards.appendChild(col);
}

// Remove all displayed cards
function clearPetCards() {
  const petCards = document.getElementById("petCards");
  petCards.innerHTML = "";
}

// Display all pets from the salon object
function displayAllPets() {
  clearPetCards();
  salon.pets.forEach(displayPetCard);
}

// Delete pet by name
function deletePet(name) {
  const index = salon.pets.findIndex((pet) => pet.name === name);
  if (index !== -1) {
    salon.pets.splice(index, 1);
    displayAllPets();
  }
}

// Register new pet function
function registerPet() {
  const name = document.getElementById("txtName").value.trim();
  const age = parseInt(document.getElementById("txtAge").value);
  const gender = document.getElementById("txtGender").value.trim();
  const breed = document.getElementById("txtBreed").value.trim();
  const service = document.getElementById("txtService").value.trim();
  const color = document.getElementById("petColor").value.trim();

  if (!name || !age || !gender || !breed || !service || !color) {
    alert("Please fill in all fields before registering.");
    return;
  }

  // Prevent duplicate names (optional)
  const exists = salon.pets.some((pet) => pet.name.toLowerCase() === name.toLowerCase());
  if (exists) {
    alert("A pet with this name already exists.");
    return;
  }

  const newPet = new Pet(name, age, gender, breed, service, color);
  salon.pets.push(newPet);
  displayPetCard(newPet);

  alert(`${name} has been registered successfully!`);
  document.getElementById("petForm").reset();
}

// Attach event listener on form submit
document.getElementById("petForm").addEventListener("submit", function (e) {
  e.preventDefault();
  registerPet();
});

// On page load, display preloaded pets
window.onload = function () {
  displayAllPets();
};
