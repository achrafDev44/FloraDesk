// function pour recuperer 
export function getPlants(){
    const savedPlants = localStorage.getItem("plants");
    if (savedPlants) {
        return JSON.parse(savedPlants)
    }
    return null;
}
// function pour sauvegarder
export function savePlants(plants){
    localStorage.setItem("plants",JSON.stringify(plants))
}