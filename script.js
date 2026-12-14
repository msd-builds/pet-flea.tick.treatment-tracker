//List of pets
//Check for pets who are due for flea/tick treatment by comparing daysSinceTreatment and treatmentInterval.  Return pets that daysSince is greater than treatmentInterval.
//check every pet.
//check for exempted pets. true/false
//Report in list longest since treatment first and then the total pets due.
  
const pets = [
  {
    name: "Archie",
    age: 1,
    species: "Cat",
    daysSinceTreatment: 30,
    medication: "KittyGuard Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Boogie",
    age: 1.5,
    species: "Cat",
    daysSinceTreatment: 12,
    medication: "PurrProtect Collar",
    treatmentInterval: 90,
    exempt: false
  },
  {
    name: "Queen",
    age: 1.25,
    species: "Cat",
    daysSinceTreatment: 12,
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Pearl",
    age: 13,
    species: "Cat",
    daysSinceTreatment: 28,
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: true
  },
  {
    name: "Zee",
    age: 13,
    species: "Cat",
    daysSinceTreatment: 28,
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Mia",
    age: 3,
    species: "Cat",
    daysSinceTreatment: 42,
    medication: "FurFortify Oral",
    treatmentInterval: 60,
    exempt: false
  },
  {
    name: "Baby D",
    age: 1,
    species: "Dog",
    daysSinceTreatment: 31,
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Sarge",
    age: 0.5,
    species: "Dog",
    daysSinceTreatment: 60,
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Lucky",
    age: 3,
    species: "Cat",
    daysSinceTreatment: 5,
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Boots",
    age: 3,
    species: "Cat",
    daysSinceTreatment: 6,
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  },
  {
    name: "Maxx",
    age: 1.5,
    species: "Cat",
    daysSinceTreatment: 25,
    medication: "BugBlockerPro Collar",
    treatmentInterval: 120,
    exempt: false
  },
  {
    name: "Whiskers",
    age: 1.5,
    species: "Cat",
    daysSinceTreatment: 25,
    medication: "BugBlockerPro Collar",
    treatmentInterval: 120,
    exempt: false
  },
  {
    name: "Dolly",
    age: 14.5,
    species: "Dog",
    daysSinceTreatment: 360,
    medication: "PestAwayUltra Oral",
    treatmentInterval: 60,
    exempt: true
  },
  {
    name: "King",
    age: 1,
    species: "Dog",
    daysSinceTreatment: 24,
    medication: "FleaGuardPlus Oral",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Buddy Boy",
    age: 0.5,
    species: "Dog",
    daysSinceTreatment: 10,
    medication: "Canine Clear Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Aspen",
    age: 5,
    species: "Dog",
    daysSinceTreatment: 29,
    medication: "TailSafe Spray",
    treatmentInterval: 14,
    exempt: false
  },
  {
    name: "DeeDee",
    age: 11,
    species: "Cat",
    daysSinceTreatment: 240,
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Shadow Dancer",
    age: 12,
    species: "Cat",
    daysSinceTreatment: 240,
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Buggs",
    age: 11,
    species: "Cat",
    daysSinceTreatment: 240,
    medication: "WhiskerShield Topical",
    treatmentInterval: 30,
    exempt: false
  },
  {
    name: "Zero",
    age: 6,
    species: "Cat",
    daysSinceTreatment: 90,
    medication: "TickShieldMax Topical",
    treatmentInterval: 45,
    exempt: false
  }
];


function isTreatmentDue(pet) {
  if (pet.exempt === true) {
    return false;
  }

  return pet.daysSinceTreatment > pet.treatmentInterval;
}

// Use existing function to determine which pets need treatment.
const duePets = pets.filter((pet) => {
  return isTreatmentDue(pet);
});

  return pet.daysSinceTreatment > pet.treatmentInterval;
});

duePets.sort((first, second) => second.daysSinceTreatment - first.daysSinceTreatment);

console.log("MONTHLY FLEA/TICK TREATMENT REPORT");

if (duePets.length === 0) {
  console.log("No pets are due for treatment.");
}

for (const pet of duePets) {
  console.log(
    `${pet.name} | ${pet.species} | ${pet.medication} | ${pet.daysSinceTreatment} days since treatment`
  );
}

// Connect JavaScript to the HTML pet list
const petList = document.getElementById("pet-list");

// Clear the pet list
petList.innerHTML = "";

// Display each pet due for treatment
for (const pet of duePets) {
  petList.innerHTML += `
    <div class="pet-card">
      <h3>${pet.name}</h3>
      <p>${pet.species}</p>
      <p>${pet.age} year(s) old</p>
      <p>Medication: ${pet.medication}</p>
      <p>Treatment Duration:  ${pet.treatmentInterval}</p>
      <p>${pet.daysSinceTreatment} days since treatment</p>
    </div>
  `;
}



console.log(`Total pets due for flea/tick treatment: ${duePets.length}`);


let dogCount = 0;
let catCount = 0;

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



