//Check for pets who are due for flea/tick treatment by comparing daysSinceTreatment and treatmentInterval.  Return pets that daysSince is greater than treatmentInterval.
//Report in list longest since treatment first and then the total pets due with breakdown total of cats and dogs.
  
const pets = [
  {
    name: "Archie",
    age: 1,
    species: "Cat",
    lastTreatmentDate: "2026-11-15",
    medication: "KittyGuard Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Boogie",
    age: 1.5,
    species: "Cat",
    lastTreatmentDate: "2026-12-03",
    medication: "PurrProtect Collar",
    treatmentInterval: 90,
    exempt: false
  },
  {
    name: "Queen",
    age: 1.25,
    species: "Cat",
    lastTreatmentDate: "2026-12-03",
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Pearl",
    age: 13,
    species: "Cat",
    lastTreatmentDate: "2026-11-17",
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: true
  },
  {
    name: "Zee",
    age: 13,
    species: "Cat",
    lastTreatmentDate: "2026-11-17",
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Mia",
    age: 3,
    species: "Cat",
    lastTreatmentDate: "2026-11-03",
    medication: "FurFortify Oral",
    treatmentInterval: 60,
    exempt: false
  },
  {
    name: "Baby D",
    age: 1,
    species: "Dog",
    lastTreatmentDate: "2026-11-14",
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Sarge",
    age: 0.5,
    species: "Dog",
    lastTreatmentDate: "2026-10-16",
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Lucky",
    age: 3,
    species: "Cat",
    lastTreatmentDate: "2026-12-10",
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Boots",
    age: 3,
    species: "Cat",
    lastTreatmentDate: "2026-12-09",
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Maxx",
    age: 1.5,
    species: "Cat",
    lastTreatmentDate: "2026-11-20",
    medication: "BugBlockerPro Collar",
    treatmentInterval: 120,
    exempt: false
  },
  {
    name: "Whiskers",
    age: 1.5,
    species: "Cat",
    lastTreatmentDate: "2026-11-20",
    medication: "BugBlockerPro Collar",
    treatmentInterval: 120,
    exempt: false
  },
  {
    name: "Dolly",
    age: 14.5,
    species: "Dog",
    lastTreatmentDate: "2025-12-14",
    medication: "PestAwayUltra Oral",
    treatmentInterval: 60,
    exempt: true
  },
  {
    name: "King",
    age: 1,
    species: "Dog",
    lastTreatmentDate: "2026-11-21",
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Buddy Boy",
    age: 0.5,
    species: "Dog",
    lastTreatmentDate: "2026-12-05",
    medication: "Canine Clear Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Aspen",
    age: 5,
    species: "Dog",
    lastTreatmentDate: "2026-11-16",
    medication: "TailSafe Spray",
    treatmentInterval: 14,
    exempt: false
  },
  {
    name: "DeeDee",
    age: 11,
    species: "Cat",
    lastTreatmentDate: "2026-04-19",
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Shadow Dancer",
    age: 12,
    species: "Cat",
    lastTreatmentDate: "2026-04-19",
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Buggs",
    age: 11,
    species: "Cat",
    lastTreatmentDate: "2026-04-19",
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Zero",
    age: 6,
    species: "Cat",
    lastTreatmentDate: "2026-09-16",
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  }
];

// Connect JavaScript to the HTML pet list
const petList = document.getElementById("pet-list");
const toggleButton = document.getElementById("toggle-pets-button");

function getDaysSinceTreatment(pet) {
  const treatmentDate = new Date(`${pet.lastTreatmentDate}T00:00:00Z`);
  const today = new Date();

  const todayDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const treatmentDateMs = Date.UTC(
    treatmentDate.getUTCFullYear(),
    treatmentDate.getUTCMonth(),
    treatmentDate.getUTCDate()
  );

  return Math.floor((todayDate - treatmentDateMs) / (1000 * 60 * 60 * 24));
}

let dogCount = 0;
let catCount = 0;

function isTreatmentDue(pet) {
  if (pet.exempt === true) {
    return false;
  }
  
  return getDaysSinceTreatment(pet) > pet.treatmentInterval;
}

// Use existing function to determine which pets need treatment.
let duePets = pets.filter((pet) => {
  return isTreatmentDue(pet);
});

duePets.sort((first, second) => {
  return getDaysSinceTreatment(second) - getDaysSinceTreatment(first);
});

console.log("FLEA/TICK TREATMENT REPORT");

if (duePets.length === 0) {
  console.log("No pets are due for treatment.");
}

//connect button to display either duePets or all pets
let displayedPets = duePets;
let showAllPets = false;
for (const pet of displayedPets) {
  console.log(
    `${pet.name} | ${pet.species} | ${pet.lastTreatmentDate} | ${pet.medication} | ${getDaysSinceTreatment(pet)} days since treatment`
);
}

// Display each pet due for treatment
for (const pet of duePets) {
  petList.innerHTML += `
    <div class="pet-card ${pet.exempt === true ? "exempt-card" : ""}">
      <h3 class="${pet.exempt === true ? "exempt-name" : ""}">${pet.name}</h3>
      <p>${pet.species}</p>      
      <p>${pet.age} year(s) old</p>
      <p>Medication: ${pet.medication}</p>
      <p>${pet.exempt === true ? "Exempt from treatment" : ""}</p>
      <p>Treatment Duration:  ${pet.treatmentInterval}</p>
      <p>Date Last Given:  ${pet.lastTreatmentDate}</p>
      <p>${getDaysSinceTreatment(pet)} days since treatment</p>
    </div>
  `;
}

console.log(`Total pets due for flea/tick treatment: ${duePets.length}`);

for (const pet of duePets) {
  if (pet.species === "Dog") {
    dogCount++;
  } else if (pet.species === "Cat") {
    catCount++;
  }
}

// Display treatment totals on the webpage
document.getElementById("total-due").textContent = duePets.length;
document.getElementById("dog-count").textContent = dogCount;
document.getElementById("cat-count").textContent = catCount;

console.log(`Dogs needing treatment: ${dogCount}`);
console.log(`Cats needing treatment: ${catCount}`);

toggleButton.addEventListener("click", () => {  
    if (showAllPets === true) {
    showAllPets = false;
    displayedPets = duePets;
    toggleButton.textContent = "View All Pets";
  } else {
    showAllPets = true;
    displayedPets = pets;
    toggleButton.textContent = "View Pets Due";
  }

 petList.innerHTML = "";
    
  
    for (const pet of displayedPets) {
    petList.innerHTML += `
      <div class="pet-card ${pet.exempt === true ? "exempt-card" : ""}">
        <h3 class="${pet.exempt === true ? "exempt-name" : ""}">${pet.name}</h3>
        <p>${pet.species}</p>      
        <p>${pet.age} year(s) old</p>
        <p>Medication: ${pet.medication}</p>
        <p>${pet.exempt === true ? "Exempt from treatment" : ""}</p>
        <p>Treatment Interval: ${pet.treatmentInterval}</p>
        <p>Date Last Given:  ${pet.lastTreatmentDate}</p>
        <p>${getDaysSinceTreatment(pet)} days since treatment</p>
      </div>
    `;
    }
  });

