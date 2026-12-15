# AURORA: The Truth

**Sprint 5 Final Version · November 18, 2026.**

A narrative science fiction, mystery, and choice-driven adventure set in Canada in the near future. Annie needs to find a job to support her mother's treatment. Her search leads her to NovaSphere and NorthBio, two companies whose research hides a connection to the AURORA project.

**[Play on GitHub Pages](https://valentino-carribale.github.io/AURORA-The-Truth/)** · [Repository](https://github.com/Valentino-Carribale/AURORA-The-Truth)

## How to Play

1. Click **Start**. In the introduction, you can play the cutscene using the video controls and then click **Continue**.
2. During the story, all interaction takes place in the **right panel**. On smaller screens, the panel is placed below the scene.
3. Read Annie's texts and thoughts, or use **Play narrator** and **Play Annie's voice** to listen to them. The same buttons allow you to pause, resume, and replay.
4. Advance with **Continue** and choose what Annie does using the decision buttons. Your choices determine the evidence she keeps, what she understands, and the ending.
5. Upon finishing a NorthBio playthrough, an invitation suggests investigating the connection with the other company and **Play again from NovaSphere**, without showing scores or internal variables. The new playthrough resets the variables and lets you connect the clues from both companies.

Voices begin when you trigger them. They do not play automatically when entering a scene, nor do they overlap. Playing the video pauses the voices; playing a voice pauses the video. The top control lets you mute or unmute the sound.

The playthrough runs in the current tab: reloading the page starts over from the beginning.

## Final Version Contents

- **63 screens:** 61 within the playthroughs, plus start and credits.
- **10 main decisions, 20 choices, and 62 complete paths**, leading to **eight endings**.
- **22 intermediate scenes** to show the consequences of your decisions and **eight time-passage screens** that mark the days, weeks, and months of the story.
- **75 thoughts and variations from Annie**, with emotions and inner voice. The content responds to what she discovered or decided in the playthrough.
- **Finished and integrated opening cutscene:** 1:56 MP4, 1920 × 1080, with narrator, Annie, and her mother voiced with ElevenLabs.
- NovaSphere and NorthBio backgrounds, ambient sounds, effects, music, and **four GIFs**. Surprise N8, Speaking N10, and the experiment rejection at NorthBio are shown in close-up. Only the animation for the NovaSphere endings retains its full framing.
- Start instructions, manual audio controls, keyboard navigation, and responsive design.

## Investigation and Consequences

The global variable `investigacion` accumulates the clues obtained during the playthrough. Reaching the experiment is not enough: what you investigated and which evidence you kept matter.

| Segment | Possible investigation |
| --- | --- |
| NovaSphere | Up to 70 points |
| NorthBio | Up to 30 additional points |
| Connected path between both companies | Up to 100 points |

Starting directly at NorthBio allows you to complete the story, but its segment contributes at most 30 points. To try to reach 100, start with NovaSphere and follow the investigation to the second company. Points reset when starting another playthrough.

At NorthBio, accepting or rejecting the trial is combined with three investigation ranges: **under 50**, **50 to 99**, and **100**. This produces six distinct endings. The other two endings close NovaSphere paths. Variables such as `pruebasGuardadas`, `empresaElegida`, `decisionExperimento`, and the states of each clue are also preserved.

## Opening the Project Locally

No package installation, compilation, external database, or API keys are required.

### VS Code and Live Server

1. Download or clone the repository and open the folder containing `index.html`.
2. With the **Live Server** extension installed, right-click on `index.html`.
3. Select **Open with Live Server**.

## Project Structure

| Location | Contents |
| --- | --- |
| `index.html` | Main document, header, screen, and footer |
| `css/style.css` | Visual identity, narrative panel, close-ups, and responsive layout |
| `js/app.js` | Rendering, events, decisions, variables, intermediate scenes, and navigation |
| `js/audio.js` | Ambient sounds, effects, manual voices, and video coordination |
| `js/db/escenas.js` | Scene texts, instructions, choices, and assets |
| `js/db/pensamientos.js` | Annie's emotions, thoughts, variations, and audio files |
| `assets/img/` | Backgrounds, characters, and intermediate images |
| `assets/animaciones/` | MP4 cutscene, GIF animations, and FLA source files |
| `assets/sonido/` | Narrations, ambient sounds, music, effects, and reference CSV |
| `sprints/` | Previous deliveries, storyboard, and decision tree |

The simple structure of the project is preserved: HTML, CSS, and JavaScript modules, with data separated in `js/db`, rendering via `innerHTML`, and events via `addEventListener`.

## Cutscene and Audio Assets

The introduction uses `assets/animaciones/AURORA_Introduccion.mp4`, configured in the `cinematica` field of the `introduccion` scene. The video has its own controls and plays at the player's choice.

| Voice | Performer generated with ElevenLabs |
| --- | --- |
| Narrator | Brian C. — Professional Latin Narrator |
| Annie | Natalia — Versatile |
| Annie's mother, in the cutscene | Regina — Meditative, Expressive, Soft |

The MP3s and MP4 are included in `assets`. **No ElevenLabs account, API key, or real-time audio generation is required to play.**

GIFs are loaded as animated images and retain their playback and transparency. Close-ups are handled with CSS in Surprise N8, Speaking N10, and the experiment rejection at NorthBio; they do not modify the original files. The animation for the NovaSphere endings retains its full framing.

## Sprints, Verification, and Playtesting

The record of files and changes carried out throughout the entire project (documentation and technical production) is accessible in the `sprints` folder, along with PDFs from recent iterations, the decision map, and the opening cutscene storyboard.

## Team and Credits

Final project for FSD and Multimedia Production · Colegio Del Carmen · 4th Year High School in Computer Science · 2026.

- **Valentino Carribale:** multimedia production, documentation, and coordination.
- **Agustín Bianchi:** programming and logic.
- **Agustín Perriello:** visual design and multimedia production.
- **Tomás Barcudi:** visual design and multimedia production.

Voices generated with **[ElevenLabs](https://elevenlabs.io/)**. Attribution for the recordings generated with the free trial for non-commercial use is preserved.

Music: **Sad Trio**, Kevin MacLeod ([incompetech.com](https://incompetech.com/)), **Creative Commons Attribution 4.0** license.