# Motion catalogue handoff

- Added a PNG comparison check using the renderer's page setup. It opens two pages per scene and seeks in opposite orders.
- Run `npm run check:determinism` for the catalogue or pass scene paths after `--`.
- Baseline: 140 HTML scenes, 18 mismatches. Shared fixes stabilize 2D GSAP transforms and Chromium rasterization. Seven scenes also received targeted state or raster fixes. Post-fix check: 146 scenes, zero failures, including the first six new examples.
- Portrait: the native `shorts-hook` recipe rendered 720×1280 at 30 fps for 150 frames.
- Coverage: 15 planned cards had direct links or catalogued recipe/route references. Nine route prose recommendations complete the shortlist. Batch 1 contains scale, fade, slide, rank-transition, smash-cut and group-motion.
- Batch 2 contains action-sequence, state-tween, color-transition, word-relay, cutaway and montage.
- Batch 3 contains time-compression, screen-shake, motion-blur, hard-cut, insert-shot and jump-cut.
- Batch 4 contains chart-filter-fade, aggregate-split-merge, unit-aggregate-transition, caption-page-swap, step-panel-walkthrough and step-recap.
- Added three bilingual principle lines to all 24 cards and their site pages. Build and static check passed for 637 effects, 152 rendered effects and 11 recipes, with 22 baseline warnings.
- Next: finish the full screenshot and embed checks, remove this checkpoint from the branch, then open the fork PR.
