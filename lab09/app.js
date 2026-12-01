/*
  COSC 219 â€” Lab 9 Â· app.js
  The asynchronous half. No DOM in this file.

  api.js is provided and pretends to be a server: every call takes 150ms
  and may reject. Do not change it.
*/

import { fetchTrail, delay } from "./api.js";


/* 1 â€” getTrailName(id)

     await getTrailName("knox")   â†’   "Knox Mountain"

   An async function ALWAYS returns a promise, even when the body looks
   like ordinary code. Forget the await on fetchTrail and `trail` is a
   Promise, so trail.name is undefined â€” with no error to tell you.
   ---------------------------------------------------------------------- */

export async function getTrailName(id) {
    const trail = await fetchTrail(id);
    return trail.name;
}


/* 2 â€” getTrailNames(ids)

     await getTrailNames(["knox", "myra", "bear"])
       â†’  ["Knox Mountain", "Myra Canyon", "Bear Creek"]

   All of them, AT THE SAME TIME. Three 150ms calls should take about
   150ms in total, not 450.

   A for loop with an await inside runs them one after another. Start them
   all first â€” map gives you an array of promises â€” then wait for the lot
   with Promise.all.

   There is a timing test. Get this wrong and it fails.
   ---------------------------------------------------------------------- */

export async function getTrailNames(ids) {
    const trails = await Promise.all(ids.map((id) => fetchTrail(id)));
    return trails.map((t) => t.name);
}


/* 3 â€” getTrailSafe(id)

     await getTrailSafe("knox")   â†’   { id: "knox", name: "Knox Mountain", ... }
     await getTrailSafe("nope")   â†’   null

   fetchTrail REJECTS for an unknown id. Catch it and return null instead
   of letting it escape.

   try/catch around an await works exactly as it does around ordinary
   code. That is most of the reason async/await exists.
   ---------------------------------------------------------------------- */

export async function getTrailSafe(id) {
    try {
        return await fetchTrail(id);
    } catch {
        return null;
    }
}


/* 4 â€” loadSome(ids)

     await loadSome(["knox", "nope", "bear"])
       â†’  { loaded: ["Knox Mountain", "Bear Creek"], failed: 1 }

   Some ids are good, some are not, and you want everything that worked.

   Promise.all is the WRONG tool here: it rejects the moment any one
   promise rejects, throwing away the results that succeeded. Use the one
   that waits for every outcome and reports each â€” each result has a
   .status of "fulfilled" or "rejected".
   ---------------------------------------------------------------------- */

export async function loadSome(ids) {
    const outcomes = await Promise.allSettled(ids.map((id) => fetchTrail(id)));
    const loaded = [];
    let failed = 0;

    for (const result of outcomes) {
        if (result.status === "fulfilled") {
            loaded.push(result.value.name);
        } else {
            failed++;
        }
    }
    return { loaded, failed };
}


/* 5 â€” withTimeout(promise, ms)

     await withTimeout(fetchTrail("knox"), 500)  â†’  the trail (takes 150ms)
     await withTimeout(fetchTrail("knox"), 50)   â†’  throws "Timed out" (takes 50ms)

   Put a ceiling on how long a user waits. Race the real promise against a
   timer that throws, and take whichever settles first.

   delay(ms) is provided in api.js.
   ---------------------------------------------------------------------- */

export async function withTimeout(promise, ms) {
    const timer = delay(ms).then(() => {
        throw new Error("Timed out");
    });
    return Promise.race([promise, timer]);
}


/* 6 â€” uiState({ loading, error, items })

   Which of the four states should the page be in? Check in this order:

     loading is truthy            â†’  "loading"
     error is truthy              â†’  "error"
     items missing or empty       â†’  "empty"
     otherwise                    â†’  "loaded"

   All four have to exist. A page that only handles "loaded" shows a blank
   rectangle whenever anything else is true, and the user cannot tell
   working from broken.

   This one is not async at all.
   ---------------------------------------------------------------------- */

export function uiState({ loading, error, items }) {
    if (loading) return "loading";
    if (error) return "error";
    if (!items || items.length === 0) return "empty";
    return "loaded";
}