# 🚀 NOVAX - Getting Started Guide

Willkommen bei NOVAX! Diese Version ist fest an dein Nyxion-Modell gebunden. Das
Tool führt stets alle Anfragen über Nyxion aus, keine andere API ist verwendbar.

Folge diesen Schritten, um schnell loszulegen.

## ⚡ Schnelle Anleitung (weniger als 2 Minuten)

1. **Installation** (einmalig)

```bash
# im Projektverzeichnis
cd /Users/nicolloyd/NovaX
sudo npm install -g .
```

Stelle sicher, dass `novax` im PATH erscheint:

```bash
which novax  # sollte z.B. /usr/local/bin/novax zeigen
```

2. **NOVAX starten**

```bash
novax
```

Nach einer kurzen ASCII-Animation gelangst du ins Hauptmenü.

3. **Chat-Modus auswählen**

Wähle im Menü den Eintrag **💭 Chat with Nyxion** und stelle deine Frage.

4. **Fragen stellen oder Dateien bearbeiten**

Beispiele:

```text
You: Erkläre mir kurz, was JavaScript ist
Nyxion: JavaScript ist eine Programmiersprache...

You: create hello.js        # neue Datei anlegen
You: edit hello.js          # Datei bearbeiten
You: read package.json      # Dateiinhalt anzeigen
```

## 🔧 Konfiguration

NOVAX ist vorkonfiguriert mit einem eingebetteten Nyxion-API‑Schlüssel und dem
Modell `nyxion-base`. Du musst nichts tun. Wenn du den Basis‑Endpunkt ändern
möchtest (z.B. lokale Proxy), kannst du den Wert `nyxEndpoint` in
`~/.novax/config.json` anpassen.

Beispiel `config.json`:

```json
{
  "apiKey": "nyx_0RMf7oCBIIrNr_9j7xBo-1xOYd8nZZz9BWeacnqonuI",
  "model": "nyxion-base",
  "theme": "dark"
}
```

## 📚 Dokumentation

Im Hauptmenü findest du unter **📚 View Documentation** eine Kurzfassung aller
Befehle. Hier ein Auszug:

- `create [name]` – neue Datei erstellen
- `edit [name]` – Datei bearbeiten
- `read [name]` – Datei anzeigen
- beliebige Frage – Nyxion etwas fragen
- `back` – zurück ins Menü

## 🆘 Häufige Probleme

- **`novax` nicht gefunden** – Pfad prüfen oder erneut global installieren.
- **Keine Antwort im Chat** – Internetverbindung prüfen.
- **Editor öffnet sich nicht** – Umgebungsvariable `EDITOR` setzen (z.B. `nano`).

## ⚙️ Erweiterte Hinweise

- Der CLI-Shortcut `alias nx="novax"` spart Tipperei.
- Die Web‑UI ist verfügbar unter http://localhost:3333 wenn du den Server startest.
- Alle Abläufe basieren auf Nyxion; es gibt keine Alternative.

Viel Spaß mit NOVAX und deinem Nyxion‑Assistenten! 🎉

