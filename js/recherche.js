import { plants, displayPlants } from "./plants.js";
export function handleFilter() {

    const searchInput = document.getElementById("search-plant")
    const filterSelect = document.getElementById("filter-category")

    const searchString = searchInput.value.toLowerCase().trim();
    const category = filterSelect.value;

    const filteredPlants = plants.filter((plant)=>{

        const matchInput = plant.name.toLowerCase().includes(searchString)
        let matchCategory = false;
        if (category === "") {
            matchCategory = true;
        }else {
            matchCategory = plant.category === category;
        }
        return matchInput && matchCategory
    })
    displayPlants(filteredPlants,1,9)
}
const searchInput = document.getElementById("search-plant")
const filterSelect = document.getElementById("filter-category")

searchInput.addEventListener("input",handleFilter)
filterSelect.addEventListener("change",handleFilter)

