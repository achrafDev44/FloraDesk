let plants = [];
async function loadPlants() {
    try{
        const response = await fetch("./data/plants.json");
        const data = await response.json()
        plants = data.plants;
        console.log(plants)
    }catch(error){
        console.log("Erreur de chargement :",error)
    }
}
loadPlants();