import { plants, displayPlants } from "./plants.js";
export function handleFilter() {

    const searchInput = document.getElementById("search-plant")
    const filterSelect = document.getElementById("filter-category")

    const searchString = searchInput.value.toLowerCase().trim();
    const category = filterSelect.value;
    // recuperer le type  de tri selectionner
    const sortValue = document.getElementById("sort-plants").value;

    const filteredPlants = plants.filter((plant)=>{

        const matchInput = plant.name.toLowerCase().includes(searchString) ||  plant.scientificName.toLowerCase().includes(searchString)
        let matchCategory = false;
        if (category === "") {
            matchCategory = true;
        }else {
            matchCategory = plant.category === category;
        }
        return matchInput && matchCategory
    })
    if (sortValue === "name-asc") {
        filteredPlants.sort((a,b)=>a.name.localeCompare(b.name))

    }else if (sortValue === "name-desc") {
        filteredPlants.sort((a,b)=>b.name.localeCompare(a.name))

    }else if (sortValue === "price-asc") {
        filteredPlants.sort((a,b)=>a.price - b.price)

    }else if (sortValue === "price-desc") {
        filteredPlants.sort((a,b)=>b.price - a.price)

    }else if (sortValue === "quantity-desc") {
        filteredPlants.sort((a,b)=>b.quantity - a.quantity)
    }
    displayPlants(filteredPlants,1,9)
}
const searchInput = document.getElementById("search-plant")
const filterSelect = document.getElementById("filter-category")

searchInput.addEventListener("input",handleFilter)
filterSelect.addEventListener("change",handleFilter)

// recuperer le champ e tri 
const sortSelect = document.getElementById("sort-plants")
sortSelect.addEventListener("change", handleFilter)