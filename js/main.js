const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsContainer = document.getElementById("results");

searchBtn.addEventListener("click", async () => {
    const query = searchInput.value.trim();
    if (!query) return;

    try {
        const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`);
        renderResults(response.data);
    } catch (error) {
        console.error("Error en búsqueda:", error);
        resultsContainer.innerHTML = "<p>Error al obtener resultados.<";
    }
});

function renderResults(shows) {
    resultsContainer.innerHTML = "";

    if (shows.length === 0) {
        resultsContainer.innerHTML = "<p>No se encontraron resultados.</p>";
        return;
    }

    shows.forEach(item => {
        const show = item.show;
        const card = document.createElement("article");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${show.image?.medium || 'assets/no-image.png'}" alt="${show.name}">
            <h3>${show.name}</h3>
            <p>${show.summary ? show.summary.slice(0, 100) + "..." : "Sin descripción"}</p>
            <a href="show.html?id=${show.id}" class="btn">Ver más</a>
        `;

        resultsContainer.appendChild(card);
    });
}
