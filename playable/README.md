# RAINLINE — early playable build v0.2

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

Buildless HTML, CSS, JavaScript, and Canvas 2D. No external assets or libraries; visuals are drawn in code. A fixed-step simulation updates movement separately from rendering. A read-only `window.rainline.snapshot()` supports QA. All session state stays in memory and resets on reload.

The source can be opened directly as `index.html`, served locally, or hosted on GitHub Pages. Student project: Mustafa Hasan, GEM 380 Interaction Design Workshop.

## Version 0.2: visual and traffic pass

Detailed sedan/SUV/truck bodies now include glass, mirrors, tires, lamps, panel lines, and wet-road spray. Seven additional moving vehicles per scene provide traffic context; their deterministic starting gaps keep the immediate passing lane genuinely usable. They use the same contact detection as task vehicles.

Contact stops the attempt and shows a brief impact response, debris, tire-area haze, and visible body damage before clue–reason–action feedback. Reduced-motion mode removes shake and moving particles. These are illustrative game effects, not a crash reconstruction. The original participants did not test these effects. Adding them is the designer's interpretation; extra visual detail is not evidence of learning or simulator validity. The original three goals and research limitations remain unchanged.

