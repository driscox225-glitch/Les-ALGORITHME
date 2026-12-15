// ceci est le prompt de JS
const prompt = require('prompt-sync')();
// On demande à l'utilisateur de taper une phrase

let phrase = prompt("Veuillez saisir une phrase se terminant par un point :");

let longueur = 0;
let nb_mots = 1; // On initialise à 1 car le premier mot ne commence pas par un espace
let nb_voyelles = 0;
let i = 0;
let caractere = "";

// On parcourt la phrase caractère par caractère
while (i < phrase.length && caractere !== '.') {
    caractere = phrase[i];
    
    // Si on rencontre le point, on arrête la boucle
    if (caractere === '.') {
        break;
    }

    longueur++; // On compte le caractère

    // On compte les mots (si on trouve un espace)
    if (caractere === ' ') {
        nb_mots++;
    }

   // On compte les voyelles (en minuscules et majuscules)
    let voyelles = "aeiouyAEIOUY";
    if (voyelles.includes(caractere)) {
        nb_voyelles++;
    }

    i++;
}

// On affiche le résultat
console.log("Longueur de la phrase : " + longueur);
console.log("Nombre de mots : " + nb_mots);
console.log("Nombre de voyelles : " + nb_voyelles);
alert("Longueur : " + longueur + "\nMots : " + nb_mots + "\nVoyelles : " + nb_voyelles);