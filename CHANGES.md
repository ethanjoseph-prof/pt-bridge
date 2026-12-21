# PT Bridge

Helps a physical therapist and a patient who speak different languages understand each other, and shows exercises as demos. English, Spanish, Vietnamese, Chinese and Arabic.

## Run it

- Windows, nothing to install: double-click `start.cmd`.
- Mac (or any computer): double-click `index.html`. It runs straight from the file, with no server. See `OPEN ON MAC.txt`.
- Or: `powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 8080`, then open http://localhost:8080/
- Tests, with the server running: http://localhost:8080/tests/ (keep that tab in front)
- There is no build step. Edit a file and reload.

## What it does

Pick the patient's language at the top. It applies everywhere.

**Talk**
- 23 phrases and 36 form cues in ten topics, with search in English or the patient's language.
- Tap a line and it fills the screen in large type and plays aloud. 18 of the questions have answers the patient can tap: yes or no, side, body map, 0 to 10 pain, choices, or their own words. The answer reads back in English at the bottom.
- Type anything else and tap Translate. This uses the browser's built-in translator, where it has one, and the result is marked as machine translation.

**Demos**
- 13 exercises, each a 31-second video with five steps, half speed, and eight cues to say while the patient practices.
- Add demos to a handout, then print it in both languages or send it to a phone. The link holds a language and exercise names, nothing about the patient.

**Settings** (the sliders button at the top right)
- Theme: Automatic, Light or Dark. Automatic follows the device, or Claude's own theme on the claude.ai page.
- Text size: Normal, Large or Larger. Motion: Automatic or Less.
- Voice: Any, Female or Male, plus a choice of exact voice for the patient's language, a speed (slower, normal, faster) and a Test button.
- Read phrases aloud when tapped: On or Off. The speaker buttons always play.
- Reset puts everything back.

Browsers don't say whether a voice is male or female, so the app goes by the voice's name (David, Pablo, HoaiMy and so on). A voice it doesn't recognise is listed without a label. When the language has no voice of the chosen kind, Settings says so and another is used. Voices come from the device: Windows, macOS, Android and iOS each have different ones, and more can be added in the system's speech settings.

Nothing the patient answers is saved. Only the chosen language and the settings are remembered on the device.

| File | Holds |
|---|---|
| `app/content.js` | Phrases, form cues, answers, body areas and exercise names |
| `app/guide.js`, `app/videos` | Exercise steps in five languages, and the videos |
| `app/figure.js` | The person in the drawings, and how each exercise moves |
| `app/text.js` | Button and label wording |
| `app/core.js` | Languages, links |
| `app/settings.js` | Settings, light and dark, and which voice speaks |
| `app/parts.js` | Shared pieces: speech, drawings, demo card, dialogs |
| `app/talk.js`, `app/demos.js` | The two sections, the handout and the patient's phone page |
| `app/main.js`, `app/style.css` | Header and screen choice, all styling |

To add a phrase, add a line with all five languages to `phrases` or `cues` in `app/content.js`. To let the patient answer it, add its English wording to `replies`.

## Removed in this version

- Patient list and records, registration, visit times, appointments, insurance and consent boxes.
- The check-in and follow-up questionnaires. Their questions and answers are now tap-to-answer phrases in Talk.
- Assigning sets, reps and rest, the timed player, tick boxes, streaks, pain reports and the chart note.
- Links that carried patient answers between devices. Old links now just open Talk.
- The steps no longer say "the time in your plan". They say "as long as your therapist asks", which is new AI-written wording in all five languages.

Records saved by the earlier version stay in the browser's storage but are no longer read. Clearing the site's data removes them.

Earlier versions: `PT-Bridge-v3.zip` (with records and check-in), `PT-Bridge-v2.zip`, `PT-Bridge-before-redesign.zip`, `PT-Bridge-original`.

## Still open

1. The wording was written or extended by AI. All languages need a fluent reviewer, and several Arabic lines address a man only.
2. A physical therapist should review the steps, videos, highlighted muscles and which cues go with which exercise.
3. Speech needs a voice for that language on the device. Without one, the text still shows.
4. Typed translation needs a browser with a built-in translator (recent Chrome or Edge on a computer). It downloads a language model the first time.
5. The Speak button uses the browser's own speech service, which may send audio to the browser's maker. Turn it off before real use if that is not allowed.
6. "Send to phone" needs the app to be online at a real address. The code picture also needs an internet connection.

## Tested December 19, 2026 (desktop app's built-in browser)

All 109 checks pass: every topic, answers reading back in English, search, typed translation with a stand-in translator, all 13 demos, the handout, damaged links, five languages at 360, 768 and 1200 px, and every setting, including voice choice with stand-in voices and dark mode with larger text at 360 px. Desktop and phone sizes were also checked by eye.

Not tested: spoken audio, dictation, a real translation by the browser, a real phone, a printed page, and a full keyboard-only or screen-reader pass.
