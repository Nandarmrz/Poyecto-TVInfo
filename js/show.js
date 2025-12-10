const params = new URLSearchParams(window.location.search);
const showId = params.get("id");

const container = document.getElementById("showDetails");

async function loadShow() {
    try {
        const [showRes, episodesRes] = await Promise.all([
            axios.get(`https://api.tvmaze.com/shows/${showId}`),
            axios.get(`https://api.tvmaze.com/shows/${showId}/episodes`)
        ]);

        renderShow(showRes.data, episodesRes.data);
    } catch (error) {
        console.error("Error cargando serie:", error);
        container.innerHTML = "<p>Error al cargar la información.</p>";
    }
}

function renderShow(show, episodes) {
    container.innerHTML = `
        <div class="show-header">
            <img src="${show.image?.medium || 'assets/no-image.png'}" alt="${show.name}">
            <div>
                <h2>${show.name}</h2>
                <p>${show.summary || "Sin descripción disponible"}</p>
                <p><strong>Géneros:</strong> ${show.genres.join(", ")}</p>
            </div>
        </div>

        <h3>Episodios</h3>
        <ul class="episode-list">
            ${episodes
                .map(ep => `<li>${ep.season}x${ep.number} - ${ep.name}</li>`)
                .join("")}
        </ul>
    `;
}

loadShow();
