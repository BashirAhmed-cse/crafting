# CottonCraft Studio: completion report

## How to run it

1. In `D:\Applications\craft`, run `npm start`. The production build is already made. After any code change, run `npm run build` first.
2. On this computer, open http://localhost:3000.
3. On the phone, join the same Wi-Fi and open `http://<this computer's IP>:3000`. It was http://192.168.0.104:3000 when tested, but the IP can change. `npm start` prints the current one next to "Network".
4. If the phone cannot connect, Windows Firewall may be blocking Node.js. Allow it on private networks.

The computer must stay on while the phone uses the app. Progress, records and photos are saved in the phone's browser, not on the computer. Use the backup button on the Records page now and then.

## What the app does

- **Home and Products:** 17 products with large pictures, size, difficulty, estimated cord and progress, plus filters and search.
- **Product workspace:** nine stages from the finished look to the quality check, with a button that resumes at the right step.
- **Guided steps:** one action per screen, with a diagram, Bengali instructions, materials, warnings, common mistakes and corrections. Progress saves automatically.
- **Part guides:** size, colours, cord, starting point, direction, steps, checkpoints, mistakes and final inspection for each part.
- **Ten-row test:** she types the measured width of ten rows, and the app shows adjusted turns and rows if it is not 4.0 cm.
- **Tools:** cord calculator by colour and part, and size calculators for round, oval, wall rows and handles, each with its formula.
- **Knowledge:** 14 technique topics and the full list of mistakes, with a button back to her step.
- **Records:** actual cord, time, size, tested machine settings, problems, fixes and photos, kept apart from the handbook estimates.

## Product guides completed

| Product | Guided steps |
|---|---|
| Quartet Coaster Set | 80 |
| Halo Decorative Tray | 58 |
| Honey Bucket Bag | 65 |
| Harbour Storage Basket | 75 |
| Skyline Tote | 74 |
| Trio Desk Organizer | 96 |
| Cloud Shoulder Bag | 63 |
| Sky Crossbody | 64 |
| Haven Oval Basket | 51 |
| Flourish Table Runner | 62 |
| Little Paw Mat | 73 |
| Ripple Vanity Tray | 61 |
| Atelier Strap Tote | 68 |
| Dawn Tissue Cover | 56 |
| Orb Lidded Basket | 72 |
| Harvest Carry Basket | 70 |
| Gather Bowl Tray Set | 71 |

The last nine come from the reference photos, not the handbook. Their sizes, turns, rows, cord and times are our own proposals, calculated from ten rows = 4.0 cm. The large pictures are 3D drawings of the design. The original photo is shown inside each guide.

These counts include the shared cord, machine and practice steps. Once she has done those for one product, she can tick them off quickly in the next.

## Not verified yet

No product has been made from these guides, so all sizes are proposed and all cord amounts are estimates.

**Test these first**

- **Ten rows = 4.0 cm.** Every turn and row count depends on this.
- **Machine settings.** The starting values (zigzag about 0.5 cm, stitch about 0.3 cm, needle 90 or 100) come from articles about domestic machines, so test them on scraps on your industrial machine.
- **Presser foot height.** Handle joins need about 0.8 cm of clearance.

**By product**

- **Quartet:** whether the needle holds the first two turns. Coaster 2 changes colour after two turns, but the handbook says to wind three first, so the guide winds two and marks it for testing.
- **Halo:** whether a 32 cm base stays flat.
- **Honey, Harbour and Skyline:** whether soft walls stand at 24, 26 and 32 cm.
- **Trio:** whether a 9.6 cm pot clears the machine head. This is the riskiest product. The three pots are joined by hand sewing, as in the handbook.
- **Cloud:** wall angles are starting guesses, and shoulder comfort is untested.
- **Sky:** the button is decorative and does not close the bag.
- **Honey and Sky straps, and all handles:** no load is proven. Hanging 3 kg for 10 minutes is a test, not a guarantee.

**The five added products**

- **Haven:** whether the low wall can be held at an even lean.
- **Flourish:** the discs and scrolls touch only at small points. Each scroll is cut at 75 cm and trimmed to length once its large coil is sewn. Two of the six scrolls (notches 1 and 3) are turned over. Test two small discs first (it is a practice step). The 3.2 cm coil may be too small to turn on the machine.
- **Little Paw:** each piece has its own ivory rings (3 turns on the pad, 2 on each toe) inside the two outline rows. The ring width is read from the photo by eye. The pads touch at seven small points, and the two outline rows hold them together. It needs a separate non-slip underlay on the floor.
- **Ripple:** the wave divider is a flat strip, machine sewn, then bent and sewn into the tray by hand. Whether it stands firmly is untested.
- **Atelier:** the straps are made first and sewn on in three rounds, after wall rows 10, 40 and 72. The strap is held on the outside with blue hand stitches, then sewn from inside the bag with the strap underneath. This method and the load it can carry are untested. Try the small practice bag (ten wall rows) first. It only tests the first round, not the reach into a tall wall.

**The four products added on 27 December 2026**

- **Dawn:** the oval roof starts around a paper template, with an open slot in the middle. Measure the tissue box first.
- **Orb:** the wall swells out and closes in again, so the holding angle changes on every row. The cord ring under the lid is our addition.
- **Harvest:** the handles are sewn from the inside of the basket. The knots in the photo are replaced by sewn joins with coiled buttons over them. The load it can carry is unknown.
- **Gather:** the hand-holes are made by lifting four rows over a 12 cm gap (there is a practice step). The bowls are very small to turn on the machine. By calculation only about 0.8 cm is free around the five bowls, so check the first bowl in the tray before making the rest.

**Where the handbook was silent or unclear**

- Washing and cleaning are not covered. The guides mark that advice as added by us.
- The handbook gives one cord total for the three Trio pots. The amount for each pot is calculated with the handbook's own formula.
- The handbook says to keep all colour changes on one line, but tells you to keep two joins at least 3 cm apart on the first coaster. The guide follows the coaster instruction there.
- The short oval practice piece is our addition.

## Checks

- Production build, type check and lint pass.
- Turn sizes, wall rows, colours and cord totals match the handbook's tables. Every handbook step is used in a guide. Run it again with `node scripts/check-content.mjs`.
- All 1,411 pages and 236 images load.
- With the first eight products, 212 pages were measured at 360 px and 1280 px wide, with no sideways overflow, missing pictures or browser errors. This covered every stage, part, topic and record page, and a sample of the step screens.
- 36 interaction checks pass, including resume, un-ticking, zoom, the completion screen, photos after reload, and backup and restore.
- The five added guides were checked on a sample of screens at phone and desktop width.
- All 323 pages of the four newest guides were measured at 360 px and 1280 px wide, with no sideways overflow or missing pictures.
- The 1,051 pages of the first 13 products were saved before the four newest were added and compared afterwards. They are identical.
- The content of the first eight products was compared before and after the additions and is identical. Saved progress, records and measurements from before the additions are kept.
- Testing used Chrome on this computer at phone sizes. It has not been opened on a real phone yet.

## Labels and loading speed (2026-12-28)

- All 17 guides now mark sizes as proposed and cord amounts as estimated on the parts, part, step and quality pages. No size, amount or instruction changed.
- For everyday use run `npm run build` once, then `npm start`. `npm run dev` is for changing the code and is much slower: about 7 s to finish loading the catalog against 3 s, on a simulated slow phone.
- Speed changes: one heading font weight instead of three, diagram pictures on the final and size pages load as they scroll into view, the next step is fetched ahead, and the phone keeps pictures for a day.
- A picture replaced under the same file name can stay old on a phone for up to a day or one more visit.

## Five products from the owner's photos (2026-12-28)

- Added Bloom Petal Baskets, Soleil Loop Placemat, Swirl Button Bowl, Rosette Petal Tray and Whisker Coaster Set. The app has 22 products.
- The owner's photos are in `public/originals/`, byte for byte as supplied. The product and final pages show them whole. Three tall ones are framed shorter on the catalog card only.
- Drawings beside the photo explain sizes and steps. None of the five has been made yet. All sizes, cord amounts and times are estimates.
- The catalog sorts by the day a product was added (`lib/added.ts`), newest first by default. The choice is kept under `cottoncraft:sort`, apart from progress and records.
- Checked: 1,804 pages and 298 pictures load. All 1,383 guide pages of the first 17 products are identical to before. All 379 pages of the five new guides fit a 360 px screen.

## Nine jute products (2026-12-30)

- Added Burrow Pet Basket, Lattice Loop Mat, Meander Oval Rug, Meadow Square Tray, Eclipse Two-Tone Tote, Orbit Round Shoulder Bag, Cradle Loop Tote, Filigree Storage Basket and Keepsake Lidded Box. The app has 31 products.
- These nine are made of 4mm Jute Cord in the colours of the owner's photos. Their machine, practice and finishing steps are separate from the cotton ones (`content/new/jute.ts`, `jute-data.ts`, `jute-guide.ts`). The jute ten-row width is saved apart as `tenRowsJute`.
- None has been made yet. Sizes are proposed, cord amounts, weights and times are estimates, and every jute making step says Prototype Test Required.
- The nine photos are in `public/originals/`, byte for byte as supplied.
- Checked: all 716 pages of the new guides fit 360 px and 1280 px screens with no missing pictures. The guide pages of the first 22 products read the same as before.

## Files

**Changed:** `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `next.config.ts`

**Added**

- `app/`: pages for `products`, `workshop`, `tools`, `knowledge` and `records`, plus `manifest.ts`, `not-found.tsx` and `icon.svg`
- `components/`: `nav`, `ui`, `library`, `progress`, `player`, `checks`, `mistake`, `records`, `tools`, `zoom`, `stitch`, `lazy-pictures`, and the drawings in `diagram/`
- `content/`: product guides in `products/`, shared steps, mistakes, knowledge topics, and handbook data in `generated/`
- `lib/`: saving, photos, geometry, Bengali numbers and card data
- `public/handbook/`: the handbook's pictures; `public/icon.svg`
- `content/new/`: measurements and drawings of the added products; `public/new/`: their pictures
- `scripts/render/`: draws the 3D pictures. Run `node scripts/render/new-products.mjs <product>`
- `scripts/import-handbook.mjs` and `scripts/check-content.mjs`

No packages were added.
