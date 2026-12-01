let plants = [];
async function loadPlants() {
    try{
        const response = await fetch("./data/plants.json");
        const data = await response.json()
        plants = data.plants;
        displayPlants();
        console.log(plants)
    }catch(error){
        console.log("Erreur de chargement :",error)
    }
}
loadPlants();
// function pour afficher les plantes
function displayPlants() {
    const container = document.querySelector("#plants-container")
    container.innerHTML="";
    plants.forEach(plant =>{
        container.innerHTML += `
            <div class="bg-white rounded-xl shadow-sm overflow-hidden">
                <img 
                    src="${plant.image}"
                    alt="${plant.name}"
                    class="w-full h-48 object-cover">

                <div class="p-4">
                    <h3 class="text-xl font-bold text-green-950 mb-1">
                        ${plant.name}
                    </h3>
                    <p class="text-xl font-bold text-green-950 mb-1">
                       ScientificName : ${plant.scientificName}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        Catégory : ${plant.category}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        Quantité : ${plant.quantity}
                    </p>
                    <p class="text-xl font-bold text-green-950 mb-1">
                        ${plant.price} DH
                    </p>
                </div>
            </div>`
    })

}