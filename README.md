# Gangsta Gang

An 18+ workshop app about running an AI project end to end: task, data, prototype, evaluation, go-live, report. The client is a squirrel gang that runs a forest and wants AI to do the thinking. Polish and English, each written separately. Made from `workszop/rybex` (`87ccd4c`); the mechanics are the same, the story, texts, pictures and lab are new.

## State

All five tasks have their own texts, data, quizzes and painted hideout:

| Task | Track id | Data |
|---|---|---|
| Zapytaj Kodeks / Ask the Code | `rag` | the Code and the gang's files, `js/docs.js` |
| Fałszywe żołędzie / Fake acorns | `vision` | 218 generated acorn photos, `assets/vision-generated/web` |
| Skrzynka skarg / The Squeal Box | `complaints` | notes from forest animals, `js/data.js` |
| Prognoza haraczu / Tribute forecast | `forecast` | monthly tribute per turf, `js/data-predict.js` |
| Bimbrownia / The still | `maint` | sensor readings of a pump and a boiler, `js/data-predict.js` |

`replay.json` holds real answers from both models (DeepSeek and Haiku, Polish, default settings, recorded 2026-12-31), so Ask the Code and the Squeal Box can be tried without a class code. After changing a prompt, a question, a document or a note run `tests/replay.mjs`; on a miss re-record with `tools/record-replay.mjs`. The scores of the sample teams are measured on the real models too: after such a change measure them again.

## Run

A static page, no build step. Open `index.html` from disk or serve the folder:

```bash
python3 -m http.server 8931
```

`?demo=1` fills in demo teams. `?rooms=0` shows the lab as a plain page. Model calls go through the shared edu-gateway (app id `rybex`) and need a class code.

## Code

- `js/docs.js` – the Code and the other files on the gang's drive, traps included. `RQ` in `js/constants.js` – the scored questions.
- `js/site-personas.js` – the gang's site (`#/gang/<page>`), characters and the drive audit. `js/file-preview.js` – what the files on the drive look like.
- `rooms/stage.js` – the painted hideout: layers, camera, stations, panels. A hideout is one entry in `HIDEOUTS`.
- `css/tokens.css` – colours and type; `css/gang.css` – header, hero, hideout, the gang's site. Raleway only, black or white text, green backgrounds.
- `tools/vision-photos.py`, `tools/vision-traps.py`, `tools/vision-rebuild.sh` – build the acorn photos. The seed decides how well the model learns: after changing it, re-measure the numbers in `EXAMPLE_TEAM_VIS` and `DEMO_TEAM_VIS` (`js/vision-pages.js`).
- `T('Polish','English')` holds both languages; one-argument calls take the English from `i18n/en.js`.

## Tests

```bash
cd tests && npm test
node facts.mjs            # every question against the documents, no browser
node guided.mjs risk site # chosen sections only
node rag-testset.mjs      # question set
```
