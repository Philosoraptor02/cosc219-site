/*
  COSC 219 â€” Lab 10 Â· jq.js
  The same job in jQuery, so you can compare.

  jQuery is loaded from vendor/ as a global, so this is a plain script,
  not a module. $ is available.
*/


/* 1 â€” jqLoadTrails(url)

   $.getJSON does the request, the ok check and the parse in one call.
   Return the array inside, defaulting to [] as before.

   It hands back a jQuery Deferred, not a real Promise. Deferreds are
   promise-like â€” .then works, and so does await.
   ---------------------------------------------------------------------- */

function jqLoadTrails(url) {
   return $.getJSON(url).then((data) => data?.trails ?? []);
}


/* 2 â€” jqDescribeError(jqXHR, textStatus)

   $.getJSON REJECTS on a 404, where fetch resolves. That is a real
   difference â€” some of jQuery's error handling is hidden inside the
   library, which is why jQuery code often looks like it has less of it.

   It hands you the jqXHR object, not an Error.

     jqXHR.status === 0          â†’  "Could not reach the server. Check your connection."
     textStatus === "parsererror" â†’  "The server sent something that was not JSON."
     otherwise                   â†’  `Request failed: ${status} ${statusText}`
   ---------------------------------------------------------------------- */

function jqDescribeError(jqXHR, textStatus) {
   if (jqXHR.status === 0) {
      return "Could not reach the server. Check your connection.";
   }
   if (textStatus === "parsererror") {
      return "The server sent something that was not JSON.";
   }
   return `Request failed: ${jqXHR.status} ${jqXHR.statusText}`;
}


/* 3 â€” jqRenderTrails(trails, $list)

   Empty the list, then one <li class="list-group-item"> per trail,
   containing two spans:

     <span class="fw-semibold">Knox Mountain</span>
     <span class="text-body-secondary ms-2">2.8 km Â· moderate</span>

   .text() sets text â€” it is textContent.
   .html() parses markup â€” it is innerHTML.
   Names from a server go in with .text(). The Lab 7 rule has not changed
   because the library did.

   Return $list. Every jQuery setter returns the object, which is why
   these calls chain.
   ---------------------------------------------------------------------- */

function jqRenderTrails(trails, $list) {
   $list.empty();

   trails.forEach((trail) => {
      const $li = $("<li>").addClass("list-group-item");
      const $name = $("<span>").addClass("fw-semibold").text(trail.name);
      const $meta = $("<span>")
         .addClass("text-body-secondary ms-2")
         .text(`${trail.km} km · ${trail.rating}`);

      $li.append($name, $meta);
      $list.append($li);
   });

   return $list;
}

/* 4 â€” jqExists(selector)   â†’  true or false

   $(".missing") returns an OBJECT with length 0, not null. An object is
   always truthy, so this runs its body every single time:

       if ($(".missing")) { ... }        // always true

   querySelector returns null, which is falsy, so the native version
   fails loudly instead of silently.

   Check .length.
   ---------------------------------------------------------------------- */

function jqExists(selector) {
   return $(selector).length > 0;
}