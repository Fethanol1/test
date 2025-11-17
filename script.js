const form = document.getElementById('formAge');  
const resultat = document.getElementById('resultat');

form.addEventListener('submit', function(e){
e.preventDefault(); // empêche la page de se recharger

const prenom = document.getElementById('prenom').value;// on récupère la valeur des constantes demander à l'utilisatuer grace a l'id
const annee = document.getElementById('annee').value;

if(prenom === '' || annee === ''){
resultat.textContent = "Veuillez remplir tous les champs.";
return;
}// si les cases sont vides on affichhe le texte "veuillez..."

const age = 2025 - annee; // Calcul de l'âge

resultat.textContent = prenom + ", tu as " + age + " ans."; // résultats avec texte de l'âge
});