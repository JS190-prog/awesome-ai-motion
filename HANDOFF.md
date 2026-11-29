# Motion catalogue handoff

- Added a PNG comparison check using the renderer's page setup. It opens two pages per scene and seeks in opposite orders.
- Run `npm run check:determinism` for the catalogue or pass scene paths after `--`.
- Next: diagnose the full baseline output, fix seek-dependent scenes, then render the ranked coverage additions in batches.
