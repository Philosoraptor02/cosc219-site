/*
  COSC 219 â€” Lab 9 Â· main.js
  The only file that touches the page.
*/

// import TRAIL_IDS from ./api.js
// import loadSome and uiState from ./app.js
import { TRAIL_IDS, fetchTrail } from "./api.js";
import { uiState } from "./app.js";


/* Collect the four state panels by id. */
const panels = {
    loading: document.querySelector("#state-loading"),
    error: document.querySelector("#state-error"),
    empty: document.querySelector("#state-empty"),
    loaded: document.querySelector("#state-loaded"),
};

const searchInput = document.querySelector("#search");
const ratingSelect = document.querySelector("#rating");
const loadBtn = document.querySelector("#load-btn");

/* show(state) â€” toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function show(state) {
    for (const [name, el] of Object.entries(panels)) {
        el.classList.toggle("d-none", name !== state);
    }
}

/* card(trail) â€” one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */
function card(trail) {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
    <div class="card h-100">
      <div class="card-body">
        <h2 class="card-title h5"></h2>
        <p class="card-text text-body-secondary mb-0"></p>
      </div>
    </div>
  `;
    col.querySelector(".card-title").textContent = trail.name;
    col.querySelector(".card-text").textContent = `${trail.km} km · ${trail.rating}`;
    return col;
}

/* load() â€” the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
async function load() {
    show(uiState({ loading: true }));

    try {
        const allTrails = await Promise.all(TRAIL_IDS.map((id) => fetchTrail(id)));
        const query = searchInput.value.trim().toLowerCase();
        const rating = ratingSelect.value;

        const items = allTrails.filter((t) => {
            const matchesName = t.name.toLowerCase().includes(query);
            const matchesRating = rating === "all" || t.rating === rating;
            return matchesName && matchesRating;
        });

        const state = uiState({ items });
        if (state === "loaded") {
            panels.loaded.replaceChildren(...items.map(card));
        }
        show(state);
    } catch (err) {
        panels.error.textContent = err.message;
        show(uiState({ error: err }));
    }
}

/* Wire the Load button, then call load() once so the page is not blank. */
loadBtn.addEventListener("click", load);
load();