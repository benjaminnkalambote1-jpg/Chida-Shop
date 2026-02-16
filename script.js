let panier = [];
let total = 0;

function ajouterAuPanier(nom, prix) {
    panier.push({nom, prix});
    total += prix;

    document.getElementById("compteur").innerText = panier.length;
    afficherPanier();
}

function afficherPanier() {
    let liste = document.getElementById("listePanier");
    liste.innerHTML = "";

    panier.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item.nom + " - " + item.prix + "$";
        liste.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

function ouvrirPanier() {
    document.getElementById("panier").style.right = "0";
}

function fermerPanier() {
    document.getElementById("panier").style.right = "-400px";
}

function commanderWhatsApp() {
    let message = "Bonjour, je veux commander:%0A";
    panier.forEach(item => {
        message += "- " + item.nom + " (" + item.prix + "$)%0A";
    });
    message += "Total: " + total + "$";

    window.open("https://wa.me/243XXXXXXXXX?text=" + message);
}

function simulerPaiement() {
    alert("Paiement Mobile Money simulé avec succès !");
}


