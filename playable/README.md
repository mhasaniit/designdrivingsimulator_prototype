# RAINLINE — early playable build v3.0

A coded, real-time game prototype developed after the original wet-road study. The original screen-based prototype remains at the repository root. This version is a separate work in progress at `playable/`.

## Play

- Hold **A/D or Left/Right** to steer.
- Hold **W/Up** to accelerate.
- Hold **S/Down/Space** to brake.
- **P/Escape** pauses. Touch/pointer controls are also provided.
- Optional **Show clues** highlights the relevant vehicles and displays scene clues.
- No fastest-time score, response upload, analytics, or participant data collection.

The three prompts remain: **the truck brakes**, **an opportunity to pass**, and **your exit is coming up**. Unlike the earlier screenshot activity, the world updates continuously. Vehicles move relative to the player; lane changes, contact, road-edge departures, a passing maneuver, and an exit are evaluated by game logic.

## What the evidence changed

| Supplied study evidence | Interpretation | Implemented design response |
| --- | --- | --- |
| Two interpretable comments mention passing/lane-space confusion; all three noted participants tried passing in at least one situation. | Make intended traffic clues easier to read. | Visible lane occupancy, moving vehicles, brake lights, explicit scene descriptions, optional clue hints. |
| 7/12 usable difficulty ratings said too easy, and one comment noted repeated braking answers. | Vary what the player must do; predictable answers and confusing scenes can coexist. | Create room in the first scene, actually pass in a clear lane in the second, then slow and exit in the third. Braking behind the truck is not labelled unsafe merely because it does not complete the passing goal. |
| 11/12 usable ratings said feedback mostly/completely explained why; 6/12 said it helped with the next situation. One comment requested simpler terms. | Connect the clue, reason, and next action. | Plain-language feedback with those three parts; optional reflection about which clue mattered. |

These are aggregate, descriptive comparisons. Retained respondents can differ across questions; survey and observation groups may overlap. This new game was **not** used in the reported 15-person study. The study does not establish this build's learning effectiveness, real-world transfer, or safety validity.

## Research connections (APA 7)

Prabhakharan, P., Bennett, J. M., Hurden, A., & Crundall, D. (2024). The efficacy of hazard perception training and education: A systematic review and meta-analysis. *Accident Analysis & Prevention, 202*, Article 107554. https://doi.org/10.1016/j.aap.2024.107554

van der Kint, S. T., van Schagen, I., Vlakveld, W., Mons, C., de Zwart, R., & Hoekstra, T. (2024). A brief PC-based hazard prediction training program improves young novice drivers’ hazard perception skills compared to a control group over time. *Transportation Research Part F: Traffic Psychology and Behaviour, 102*, 64–76. https://doi.org/10.1016/j.trf.2024.02.007

Wisniewski, B., Zierer, K., & Hattie, J. (2020). The power of feedback revisited: A meta-analysis of educational feedback research. *Frontiers in Psychology, 10*, Article 3087. https://doi.org/10.3389/fpsyg.2019.03087

Zhang, S., Zhao, C., Zhang, Z., & Lv, Y. (2025). Driving simulator validation studies: A systematic review. *Simulation Modelling Practice and Theory, 138*, Article 103020. https://doi.org/10.1016/j.simpat.2024.103020

The hazard-training papers inform clue explanation and active practice. The feedback paper is broader educational evidence, not a driving study. The simulator-validation review helps set limits on claims. None tests this particular game.

## Work in progress

The game uses simplified, illustrative physics and game-specific thresholds. It is not driving instruction, a realistic vehicle simulator, or an assessment of driving ability. Road-speed values and success criteria are game rules, not recommendations for driving in rain.

Next: refine road/exit geometry and vehicle behavior, add more varied scenes, review input/accessibility, and evaluate whether people can explain clues and apply them in a new situation. No new participant evaluation has been completed for this build.

## Implementation

Buildless HTML, CSS, JavaScript, and Canvas 2D. Original image assets and a generated background are rendered in Canvas; no external game libraries are used. A fixed-step simulation updates movement separately from rendering. A read-only `window.rainline.snapshot()` supports QA. All session state stays in memory and resets on reload.

The source can be opened directly as `index.html`, served locally, or hosted on GitHub Pages. Student project: Mustafa Hasan, GEM 380 Interaction Design Workshop.

## Version 3.0: original BMW artwork and tested rule fixes

The truck uses a clipped sprite from the original generated `highway-follow-evening.webp` artwork. The BMW uses a new direct rear-view sprite generated from that reference so player and traffic cars face straight along the road. These are image sprites, not licensed or fully rotatable BMW 3D models. A new clean background plate was generated from that same scene with the built-in image tool; the prompt removed vehicles and dashboard while preserving the rainy mountain/lake setting. Canvas draws moving road markings, image-based vehicles, spray, and contact effects over that scenery.

Participant connections: passing-space confusion informs clear lane occupancy; the repeated-braking comment and 7/12 too-easy ratings inform three varied goals; the 11/12 versus 6/12 feedback contrast informs clue–reason–action explanations. P13/P14 questions about unavailable setup choices inform the direct one-vehicle, fixed-rain/dusk setup. These are design interpretations of the original evidence, not results from a new test.

Rule fixes: the first goal requires actual braking; coasting alone cannot pass it. A pass requires returning within road bounds and holding the lane briefly. Contact requires overlap with an actual vehicle; moving toward a blocked lane is no longer treated as an immediate pre-contact crash. Inputs track separate keys and pointers, with cancellation on pause/blur; brake overrides throttle. Invalid time steps are ignored, large steps are bounded. Skipping a failed goal is explicitly labelled and never counted as completed. Seven background vehicles per scene leave the intended passing gap open.

Verification: 17 deterministic model checks cover all three successful goals, contact, blocked-lane contact, early/fast/missed exits, road boundaries, invalid timing, conflicting controls, stopping/restarting, speed limits, and ambient traffic. Browser QA checks the live artwork, input response, pause/retry and contact feedback. No new participant evaluation or real-world validation has been completed.

The live code uses ../highway-follow-evening.webp from the original repository root. The offline ZIP includes that file at its root and the game under playable/. Open playable/index.html. assets-data.js embeds the generated road plate. Source image is inherited from the supplied prototype, not evidence of BMW endorsement.

Orientation correction: the three-quarter BMW crop made cars look sideways. The built-in image tool generated a symmetric, straight rear view matching the black sedan, wet finish, BMW badge and red taillights. Its transparent sprite is embedded in bmw-rear-data.js. Gameplay rules and study results are unchanged.