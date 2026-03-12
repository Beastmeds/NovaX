# NOVAX - Nyxion Edition 🚀

Eine minimal konfigurierte Version von NOVAX, die ausschließlich dein
Nyxion-Modell verwendet. Es sind keine Keys oder Provider-Ausbauten nötig –
dir stehen sofort alle Funktionen zur Verfügung.

## Installation & Setup

Die folgenden Schritte genügen, um NOVAX zu installieren und zu starten:

```bash
cd /Users/nicolloyd/NovaX
npm install
sudo npm install -g .
```

Mit `which novax` kannst du überprüfen, dass der Befehl global erreichbar ist.

## Konfiguration

Die Anwendung verwendet automatisch den eingebetteten Nyxion-API‑Schlüssel.
Wenn du spezielle Bedürfnisse hast (Proxy, eigenes Nyxion-Deployment),
kannst du den Wert `nyxEndpoint` in `~/.novax/config.json` anpassen.

Beispiel `config.json`:

```json
{
  "apiKey": "nyx_0RMf7oCBIIrNr_9j7xBo-1xOYd8nZZz9BWeacnqonuI",
  "model": "nyxion-base",
  "theme": "dark"
}
```

Es gibt keine Menüoptionen zum Ändern des Schlüssels oder des Providers – der
Build ist gesperrt.

## Features

- 💭 Chat mit Nyxion (Fragen, Code-Hilfe, Debugging)
- 📝 Dateien erstellen, bearbeiten, lesen
- 🚀 Interaktive CLI mit Terminal‑Animation und Menüs
- 🌐 Optionaler Web‑Server für Remote‑Zugriff

**Spezialbefehle im Chat:**

| Befehl | Funktion |
|--------|----------|
| `create [name]` | Datei erstellen |
| `edit [name]` | Datei bearbeiten |
| `read [name]` | Datei lesen |
| `back` | Zurück ins Menü |

## Nutzung

- `novax` – Interaktive CLI
- `npm run server` – Starte den Web‑Server (http://localhost:3333)
- `./novax-cli.sh` – Remote‑CLI via curl

## Troubleshooting

- **Befehl nicht gefunden?** Stelle sicher, dass der globale npm-Bin-Pfad in
  deiner PATH-Variable enthalten ist.
- **Keine Chat-Antworten?** Prüfe deine Internetverbindung.
- **Editor startet nicht?** Setze `export EDITOR=nano` oder einen anderen Editor.

## Aktualisierung

```bash
cd /Users/nicolloyd/NovaX
git pull
sudo npm install -g . --force
```

---

*Powered by Nyxion. Alle anderen KI-Anbieter wurden deaktiviert.*
