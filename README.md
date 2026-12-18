# 20 Questions – juleudgave

Et lille hjemmelavet gætteleg til at vise på fjernsynet juleaften.
Der er 6 kategorier med 5 svar i hver, og hvert svar har 5 ledetråde,
fra meget svær til næsten oplagt. Fortælleren styrer spillet, og alle
andre gætter.

## Sådan kører du det

Ingen installation og ingen server. Det er bare en mappe med filer.

1. Download eller klon mappen.
2. Dobbeltklik på `index.html`, så åbner den i din browser.
3. Sæt browseren på fuld skærm (F11 på Windows, Ctrl+Cmd+F på Mac) og vis den på tv'et.

Skrifttyperne (Caveat og Patrick Hand) hentes fra Google Fonts, så der skal
være internet første gang. Uden internet virker spillet stadig, men med en
almindelig skrifttype.

## Sådan spiller I

- Vælg en kategori på forsiden. Spillet trækker et tilfældigt svar blandt dem, der er tilbage.
- Vis ledetrådene én ad gangen. Hver spiller har ét gæt per ledetråd.
- Tryk "Vis svaret", når nogen har gættet det, eller når alle fem ledetråde er vist.
- Krydsene på kortene viser, hvor mange svar der er brugt i hver kategori.

Spillet husker, hvor langt I er nået, også hvis siden genindlæses.
"Nulstil spil" nederst på forsiden starter forfra.

Knappen "Fuld skærm" nederst på forsiden (eller tasten F) sætter spillet på fuld skærm.

### Tastatur (i en runde)

| Tast | Gør |
| --- | --- |
| Mellemrum eller → | Næste ledetråd |
| ← eller Backspace | Fortryd sidste ledetråd |
| S | Vis svaret (efter svaret: ny fra samme kategori) |
| Esc | Tilbage til forsiden |

En lille trådløs præsentationsfjernbetjening (klikker) virker også, da de fleste sender → og ←.

## Ret spørgsmålene

Alle spørgsmål ligger i `js/questions.js`. Åbn filen i en teksteditor og ret
navne, svar og ledetråde. Ikonet for en kategori kan være `cross`, `notes`,
`gift`, `tv`, `person` eller `tree`.

## Filer

```
index.html         siden
css/style.css      udseendet
js/questions.js    kategorier, svar og ledetråde
js/app.js          selve spillet
```
