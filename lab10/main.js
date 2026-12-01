/*
  COSC 219 â€” Lab 10 Â· main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js


/* Collect the four state panels, as in Lab 9. */


/* show(state) â€” toggle d-none so exactly one panel is visible. */


/* card(trail) â€” one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */


/* load(url) â€” hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/