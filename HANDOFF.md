# Motion catalogue handoff

- Added a PNG comparison check using the renderer's page setup. It opens two pages per scene and seeks in opposite orders.
- Run `npm run check:determinism` for the catalogue or pass scene paths after `--`.
- Baseline: 140 HTML scenes, 18 mismatches. Shared fixes stabilize 2D GSAP transforms and Chromium rasterization. Seven scenes also received targeted state or raster fixes. Post-fix check: 146 scenes, zero failures, including the first six new examples.
- Portrait: the native `shorts-hook` recipe rendered 720×1280 at 30 fps for 150 frames.
- Coverage: 15 planned cards had direct links or catalogued recipe/route references. Nine route prose recommendations complete the shortlist. The first six are rendered and awaiting publication with refreshed catalog links.
- Next: finish full verification and the remaining three coverage batches, generate principle notes, then open the fork PR.
