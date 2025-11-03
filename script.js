/* 
1)Esercizi sulle classi Crea una classe User per la creazione di oggetti di tipo “utente”. Il suo costruttore dovrà inizializzare ogni oggetto utente con i seguenti attributi:- firstName- lastName- age- location Aggiungi alla classe User anche un metodo che restituisca il confronto con l'età di un'altra persona. Ad esempio, date due istanze della classe utente “x” e “y” inizializzate con le proprietà sopra descritte, il metodo dovrà restituire una frase simile a “x è più vecchio di y” a seconda del risultato del confronto. Crea degli oggetti a partire dalla classe User e verifica che la comparazione tra le età funzioni correttamente.
*/
/* 
2)Esercizi sulle classi Crea un form per la creazione di oggetti “Pet” (animali domestici). La classe Pet dovrà essere dotata delle seguenti proprietà:- petName- ownerName- species // (cane, gatto, coniglio etc.)- breed // (labrador, soriano, nano etc.) Nella classe che utilizzerai per creare questi oggetti aggiungi anche un metodo che restituisca true se due animali condividono lo stesso padrone. Crea, raccogliendo i dati dal form, diverse istanze della classe Pet e mostrane i dati in una lista sottostante.
*/

class Pet {
  constructor(petName, ownerName, species, breed) {
    this.petName = petName;
    this.ownerName = ownerName;
    this.species = species;
    this.breed = breed;
  }

  sameOwner = function (owner) {
    if (this.ownerName.toLowerCase() === owner.ownerName.toLowerCase()) {
      console.log(`Il propietario ${this.ownerName} e' il medesimo`);
    } else {
      console.log(`${owner.ownerName} e ${this.ownerName} non sono i medesimi`);
    }
  };
}

const form = document.getElementById("main-form");
const petNameInput = document.getElementById("pet-name");
const ownNameInput = document.getElementById("own-name");
const petTypeInput = document.getElementById("pet-type");
const breedTypeInput = document.getElementById("breed-type");

const petCollection = [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const petName = petNameInput.value;
  const ownName = ownNameInput.value;
  const petType = petTypeInput.value;
  const breedType = breedTypeInput.value;
  const pet = new Pet(petName, ownName, petType, breedType);
  petCollection.push(pet);
  const alreadyExist = petCollection.some(
    (pet) => pet.ownerName.toLowerCase() === ownName.toLowerCase()
  );
  if (alreadyExist) {
    console.log(`Il propietario ${ownName} e' gia presente nella lista!`);
  }
  console.log(petCollection);
  form.reset();
});

pet1 = new Pet("cioccolatino", "Loris", "Cane", "Chihuahua");
pet2 = new Pet(
  "Ludovico",
  "loris",
  "Piccione",
  "Piccione del mar adriatico subaltico"
);

pet2.sameOwner(pet1);

class User {
  constructor(firstName, lastName, age, location) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.location = location;
  }
  compareAge = function (otherUser) {
    if (this.age > otherUser.age) {
      return console.log(
        this.firstName,
        "e' piu' vecchio di",
        otherUser.firstName
      );
    } else {
      return console.log(
        this.firstName,
        "e' piu' giovane di",
        otherUser.firstName
      );
    }
  };
}

const utente1 = new User("Luca", "Pezolo", 35, "Foggia");
const utente2 = new User("Thomas", "Turato", 32, "Ravenna");
const utente3 = new User("Carlo", "Tini", 11, "Bari");

utente2.compareAge(utente1);
utente3.compareAge(utente2);
