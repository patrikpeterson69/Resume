# Patrik Peterson – CV

En statisk CV-sida byggd med HTML, Tailwind CSS (CDN) och vanilla JavaScript.

## Starta sidan

### Alternativ 1 – Öppna direkt i webbläsaren
Dubbelklicka på `index.html` — det är allt som krävs. Ingen installation behövs.

### Alternativ 2 – Live server (rekommenderas för utveckling)
Om du har VS Code installerat kan du använda tillägget **Live Server**:
1. Installera tillägget [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) i VS Code
2. Högerklicka på `index.html` → **Open with Live Server**
3. Sidan öppnas på `http://127.0.0.1:5500` och uppdateras automatiskt vid ändringar

### Alternativ 3 – Python (om du har Python installerat)
```bash
python -m http.server 8000
```
Öppna sedan `http://localhost:8000` i webbläsaren.

## Uppdatera CV-innehållet
All data finns i `data.js` — redigera det filen för att uppdatera text, erfarenheter, kompetenser osv.
Ingen HTML behöver röras.

## Struktur
```
index.html   ← Tomt skal
data.js      ← All CV-data
main.js      ← Renderar sidan dynamiskt
```
