// The prompt from Oleg's Home Designer video (2026-12-14), word for word.
export const PROMPT = `Build me a web app called Home Designer and publish it as a Claude artifact, so I can open it on claude.ai, install it on my desktop and share the link.

What it does: I give it a floor plan, it furnishes the apartment with real furniture, shows me photo-real rooms, lets me swap any piece, and films a video walkthrough.

How it works

- Every picture and video is made through the viewer's own Higgsfield connector (MCP). Pictures: Nano Banana 3, 16:9, 2k. Video: HappyWan, 16:9, with its own sound.
- The page cannot load pictures from other sites. Fetch previews and upload files through Higgsfield's sandbox_exec tool and show them as data URLs.
- Ask Claude (the artifact's own sample capability, with images) to read the floor plan and to read shop pages.
- Keep projects in localStorage and pictures in IndexedDB.
- Plain HTML, CSS and JS, no framework. One small file per job: Higgsfield calls, prompts, library, shops, storage, screen.

Furniture library

- Ship about 200 pieces inside the app as one JSON: about 100 iconic design pieces (Italian and French classics) plus the catalogs of two furniture shops near me. Scrape them with Firecrawl.
- Each piece: id, name, designer or brand, category, one sentence on how it looks, real size, product link, picture link, small thumbnail.
- My shops: I paste a link to any shop's category page, Firecrawl reads it, Claude turns it into pieces, they join my library.

Screens

- Rooms: one large picture of the current shot, a strip of the other shots, and the list of pieces in this shot, each with a Swap button. Undo and Redo per shot.
- Picker: search, filter by source and type, pick a piece, pick a colour (as pictured, ten pastels, or any colour), press Swap. The price in credits is on the button.
- Video tour: choose length (10, 15, 20 seconds) and quality (480p by default, 720p, 1080p), see the price, press Make.
- Source: the floor plan the apartment was made from.
- New apartment: upload a floor plan, Claude returns the rooms in walking order, 4 to 8 pieces per room, a camera position per room, and a route for the video. Show the plan and the total price before anything is generated.

The rules that make it work

- A swap is an edit, not a new picture. Send the current shot as reference 1 and the product photo as reference 2, name the old piece, and say that everything else stays pixel-identical.
- A swap changes one shot only. If other shots still show the old piece, show a note with a button: change it there too, with the price. In those edits also send the already swapped shot as reference 3, so it is the same object.
- The tour is one clip from the video model, never edited. Send the room shots as image references and describe one walk a person could really do: start at the front door, go through the doors that exist on the plan, never stop, never spin on the spot, turn by walking a wide loop. Claude writes this route from the floor plan.
- End the tour prompt with the music you want, for example: Soundtrack: warm ambient deep house, soft pads and deep bass, no drums, music only.
- Generation never blocks the app. Show a small line in the corner with what is running and a clock. Lock only the shot being changed. Several jobs can run at once.
- Show the real price from Higgsfield's cost estimate on every button. Nothing is charged before a press.
- Turn every connector error into one plain sentence that says what to do.

Sample

- Ship one finished apartment inside the app, made from my floor plan (attached): four shots (kitchen and dining, living room, bedroom, the whole space from the balcony) and one 20 second tour. Make the shots at 2k and the tour at 480p first, show me, and ask before spending more.

Before you call it done

- Tell me the cost in Higgsfield credits before you generate anything, and stop at the budget I give.
- Write tests for the prompts and the Higgsfield calls, and test the screen against a fake connector.
- Open the page at desktop and phone width and fix anything that overlaps or is cut off.`;
