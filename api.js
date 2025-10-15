document.addEventListener("DOMContentLoaded", function () {
    const container = document.querySelector(".container");

    fetch("https://pokeapi.co/api/v2/pokemon?limit=100&offset=0")
        .then(response => response.json())
        .then(data => {
            data.results.forEach(pokemon => {
                const pokemonUrl = pokemon.url;

                fetch(pokemonUrl)
                    .then(response => response.json())
                    .then(pokemonData => {
                        const pokemonCard = document.createElement('div');
                        pokemonCard.classList.add('card');
                        
                        pokemonCard.innerHTML = `
                            <h1 class="titulo">El Pokémon es:</h1>
                            <h2 class="nombre">${pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1)}</h2>
                            <img class="imagen" src="${pokemonData.sprites.other['official-artwork'].front_default}" alt="${pokemonData.name}">
                        `;

                        
                        pokemonCard.addEventListener("click", function() {
                            const seleccionada = document.querySelector(".card.seleccionada");
                            if (seleccionada && seleccionada !== pokemonCard) {
                                seleccionada.classList.remove("seleccionada");
                            }
                            pokemonCard.classList.toggle("seleccionada");
                        });

                        container.appendChild(pokemonCard);
                    })
                    .catch(error => {
                        console.error("Error al obtener los datos de un Pokémon:", error);
                    });
            });
        })
        .catch(error => {
            console.error("Error al obtener los datos de la API:", error);
            container.innerHTML = '<p style="color:red;">Error: No se pudieron cargar los Pokémon.</p>';
        });
});
