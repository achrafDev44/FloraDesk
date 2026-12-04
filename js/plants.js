import { getPlants, savePlants } from "./storage.js";
import { validerPlante } from "./validation.js";

export let plants = [];
let currentPage = 1;
const plantsPage =9;
// function pour charger les plants
async function loadPlants() {
    try{
        // verifier si les plantes dans localstorage
        const savedPlants = getPlants()
        if (savedPlants) {
            plants = savedPlants
        }else {
            const response = await fetch("./data/plants.json");
            const data = await response.json()
            plants = data.plants;
            savePlants(plants);
        }
        displayPlants();
    }catch(error){
        console.log("Erreur de chargement :",error)
    }
}    
loadPlants();

// function pour reinitialiser le formulaire
function resetFormulaire(){
    document.getElementById("plant-form").reset();
}

// recuperer le button ajouter une plante
const addPlantBtn = document.getElementById("add-plant-btn")
// recuperer le modal
const plantModal = document.getElementById("plant-modal")
addPlantBtn.addEventListener("click",()=>{
    resetFormulaire();
    document.getElementById("modal-title").textContent= "Ajouter une plante"
    plantModal.classList.remove("hidden")
}) 

// recuperer le button annuler
const closeModalBtn = document.getElementById("close-modal-btn")
closeModalBtn.addEventListener("click",()=>{
    plantModal.classList.add("hidden")
})

// recuperer le formulaire
const plantForm = document.getElementById("plant-form")
// stocker l'identifiant 
let editPlantId = null;
plantForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    // recuperer les valeurs
    const name = document.getElementById("plant-name").value;
    const scientificName = document.getElementById("scientific-name").value;
    const category = document.getElementById("plant-category").value;
    const exposition = document.getElementById("plant-exposition").value;
    const quantity = document.getElementById("plant-quantity").value;
    const price = Number(document.getElementById("plant-price").value);
    const image = document.getElementById("plant-image").value;

    // verifier les donnees du formulaire
    const erreurs = validerPlante({
        name: name,
        category: category,
        exposition: exposition,
        quantity: quantity,
        price: price,
        image: image
    })
    // afficher les erreurs
    document.getElementById("error-name").textContent = erreurs.name || "";
    document.getElementById("error-category").textContent = erreurs.category || "";
    document.getElementById("error-exposition").textContent = erreurs.exposition || "";
    document.getElementById("error-quantity").textContent = erreurs.quantity || "";
    document.getElementById("error-price").textContent = erreurs.price || "";
    document.getElementById("error-image").textContent = erreurs.image || "";
    // verifier erreurs existe
    if (erreurs.name || erreurs.category || erreurs.exposition || erreurs.quantity || erreurs.price || erreurs.image) {
        console.log(erreurs)
        return
    }

    // creer un nouvel objet plante
    const newPlant = {
        id: editPlantId === null ? plants.length : editPlantId,
        name: name,
        scientificName: scientificName,
        category: category,
        quantity: quantity,
        price: price,
        image: image
    }
    // verifier si on ajoute ou modifier
    if (editPlantId === null){
        plants.push(newPlant)
    }else{
        const plantIndex = plants.findIndex(plant => plant.id == editPlantId)
        plants[plantIndex]= newPlant;
    }

    savePlants(plants)
    displayPlants()
    plantModal.classList.add("hidden");
})
// function pour afficher les plantes
export function displayPlants(donnees, page, size) {
    if (!donnees) {
        donnees = plants;
    }
    if(!page){
        page = 1;
    }
    if (!size) {
        size = plantsPage
    }
    let skipElements = (page - 1) * size;
    let takeElements = skipElements + size;
    let plantsDiplay= donnees.slice(skipElements, takeElements)
    const container = document.querySelector("#plants-container")
    container.innerHTML="";
    plantsDiplay.forEach(plant =>{
        container.innerHTML += `
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                <div class = "relative">            
                    <img 
                        src="${plant.image}"
                        alt="${plant.name}"
                        class="w-full h-32 object-cover">
                    ${plant.quantity <= 5 ? `
                        <span class ="absolute top-3 right-3 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
                            Stock critique
                        </span>    
                    `: ""}    

                <div class="p-3">
                    <h3 class="text-base font-bold text-green-950 mb-1">
                        ${plant.name}
                    </h3>
                    <p class="text-gray-500 italic mb-3">
                       ${plant.scientificName}
                    </p>
                    <p class="text-green-800 mb-2">
                        Catégory : ${plant.category}
                    </p>
                    <p class="text-gray-700 mb-2">
                        Quantité : ${plant.quantity}
                    </p>
                    <p class="font-bold text-green-900">
                        ${plant.price} DH
                    </p>
                    <button 
                        class="edit-plant-btn bg-green-600 text-white px-3 py-2 rounded-lg mt-3"
                        data-id="${plant.id}">
                        Modifier
                    </button>   
                    <button 
                        class="delete-plant-btn bg-red-600 text-white px-3 py-2 rounded-lg mt-3"
                        data-id="${plant.id}">
                        Supprimer
                    </button>    
                </div>
            </div>`
    })
    // recuperer  tous les buttons modifier
    const editButtons= document.querySelectorAll(".edit-plant-btn")
    editButtons.forEach(button=>{
        button.addEventListener("click",()=>{
            const id = button.dataset.id;
            const plantToEdit = plants.find(plant =>plant.id == id)
            editPlantId = id;
            // afficher les informations direct quand clic modifier
            document.getElementById("plant-name").value = plantToEdit.name;

            document.getElementById("scientific-name").value = plantToEdit.scientificName;
            
            document.getElementById("plant-category").value = plantToEdit.category;

            document.getElementById("plant-exposition").value = plantToEdit.exposition;

            document.getElementById("plant-quantity").value = plantToEdit.quantity;

            document.getElementById("plant-price").value = plantToEdit.price;

            document.getElementById("plant-image").value = plantToEdit.image;


            // ouvrir le modal
            plantModal.classList.remove("hidden")
            document.getElementById("modal-title").textContent = "Modifier une plante"
        })
    })
    // recuperer tous les buttons supprimer
    const deleteButtons = document.querySelectorAll(".delete-plant-btn")

    deleteButtons.forEach(button =>{
        button.addEventListener("click",()=>{
            const id = button.dataset.id;
            const confirmation = confirm("Tu peux supprimer cette plante")
            if (confirmation) {
               const plantIndex= plants.findIndex(plant=>plant.id == id);
               // trouver la position 
                plants.splice(plantIndex, 1)
                savePlants(plants)
                displayPlants();
            }
        })
    })
    renderPagination(donnees, page, size,(nouvellePage)=>{
        displayPlants(donnees, nouvellePage, size)
    })
}
// function pour afficher les buttons de paginations 
function renderPagination(donnees, page, size, afficherPage){
    
    let totalPages = Math.ceil(donnees.length / size);
    const pagination = document.getElementById("pagination");
    pagination.innerHTML= "";
    // creer le button precedent
    if (page > 1) {
        const prevBtn = document.createElement("button")
        prevBtn.textContent = "<";
        prevBtn.addEventListener("click" ,()=>{
            afficherPage(page - 1)
        })
        prevBtn.className = "bg-green-700 text-white px-4 py-2 rounded"
        pagination.appendChild(prevBtn)
    }
    // creer les buttons des numeros de page
    for(let i = 1; i <= totalPages; i++){
        const button = document.createElement("button")
        button.textContent= i;
        // afficher le page selectionner au clic
        button.addEventListener("click",() =>{
            afficherPage(i)
        })
        button.className = "bg-green-700 text-white px-4 py-2 rounded"
        pagination.appendChild(button)
    }
        // creer le button suivant
        if (page < totalPages) {
           const nextBtn = document.createElement("button")
           nextBtn.textContent = ">";
           nextBtn.addEventListener("click" ,()=>{
            afficherPage(page + 1)
        })
        nextBtn.className = "bg-green-700 text-white px-4 py-2 rounded"
        pagination.appendChild(nextBtn)

        }   
}
