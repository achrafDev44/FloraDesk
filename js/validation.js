const regexNom = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
const regexQuantite = /^\d+$/;
const regexPrix =/^\d+([.,]\d{1,2})?$/;
const regxImage = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;

// function pour verifier
export function validerPlante(donnees){
    // objet pour stocker les erreurs
    const erreurs = {}
    // recuperer
    let nom = donnees.name;
    if (nom === undefined || nom === null) {
        nom = "";
    }
    nom = nom.trim();

    let categorie = donnees.category;
    if (categorie === undefined || categorie === null) {
        categorie = "";
    }
    categorie = categorie.trim();

    let exposition = donnees.exposition;
    if (exposition === undefined || exposition === null) {
        exposition = "";
    }
    exposition = exposition.trim();

    let quantite = donnees.quantity;
    if (quantite === undefined || quantite === null) {
        quantite = "";
    }
    quantite = String(quantite).trim()

    let prix = donnees.price;
    if (prix === undefined || prix === null) {
        prix = "";
    }
    prix = String(prix).trim();

    let image = donnees.image;
    if (image === undefined || image === null) {
        image = "";
    }
    image = image.trim();

    // verifier
    if (!regexNom.test(nom)) {
        erreurs.name = "Entrer un nom entre 2 à 40 caractère. "
    }

    if (categorie === "") {
        erreurs.category = "Choisir une categorie."
    }

    if (exposition === "") {
        erreurs.exposition ="Choisir une exposition."
    }

    if (!regexQuantite.test(quantite)) {
        erreurs.quantity = "Entrer nombre entier 0 ou plus "
    }

    prix = prix.replace(",",".")
    if (!regexPrix.test(prix) || Number(prix) <= 0 ) {
        erreurs.price = "Entrer prix supérieur à zéro"
    }

    if (image !== "" && !regxImage.test(image)) {
        erreurs.image = "Entrer URL commence par https:// ou http:// et finit par extention image"
    }
    return erreurs;

}