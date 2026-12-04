import { getPlants } from "./storage.js";

const plants = getPlants() || [];

const  totalRefrences = plants.filter(plant =>plant.quantity > 0).length;

document.getElementById("total-references").textContent = totalRefrences;