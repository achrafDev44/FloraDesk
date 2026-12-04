import { getPlants } from "./storage.js";
// calculer les références
const plants = getPlants() || [];
const  totalRefrences = plants.filter(plant =>plant.quantity > 0).length;
document.getElementById("total-references").textContent = totalRefrences;

// calculer la quantité totale
const totalQuantity = plants.reduce((total, plant)=>{
    return total + Number(plant.quantity)
},0)
document.getElementById("total-quantity").textContent = totalQuantity;

// calculer la valeur total du stock
const totalValue = plants.reduce((total, plant)=>{
    return total + (Number(plant.quantity) * Number(plant.price))
},0)
document.getElementById("total-value").textContent = totalValue + " DH";

// calculer le nombre de plantes en stock critique
const criticalPlants = plants.filter(plant => Number(plant.quantity)<=5).length;
document.getElementById("critical-stock").textContent = `${criticalPlants} Plantes en stock critique`;

