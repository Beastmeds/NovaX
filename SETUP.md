# NOVAX - Claude Code Edition 🚀

Dein persönlicher AI-Coding-Assistent direkt im Terminal!

## Installation & Setup

### 1. Bereits installiert ✓
NOVAX ist global verfügbar. Du kannst es von überall starten:

```bash
novax
```

### 2. Claude API-Key einrichten (Optional aber empfohlen)

1. Besorge dir einen API-Key: https://console.anthropic.com
2. Starte NOVAX: `novax`
3. Gehe zu "⚙️ Settings" → "Set API Key"
4. Füge deinen Key ein und speichere

Danach kann Claude wirklich mit dir sprechen! 🤖

## Features

### 💭 Chat mit Claude
- Fragen beliebiger Art stellen
- Code-Tipps bekommen
- Debugging-Hilfe erhalten

**Spezial-Befehle im Chat:**
- `create [dateiname]` - Neue Datei erstellen
- `edit [dateiname]` - Datei bearbeiten
- `read [dateiname]` - Datei anzeigen
- `back` - Zum Menü zurück

**Beispiele:**
```
You: create hello.js
You: edit README.md
You: read package.json
You: wie kann ich ein Promise in JavaScript verwenden?
```

### 📝 Project Creator
Schnell neue Projekte strukturieren

### 📚 Documentation
Hilfreiche Informationen & Commands

### ⚙️ Settings
- API-Key verwalten
- Theme ändern
- Konfiguration anschauen

## Konfiguration

Die Konfiguration wird in `~/.novax/config.json` gespeichert:

```json
{
  "apiKey": "sk-...",
  "model": "claude-3-5-sonnet-20241022",
  "theme": "dark"
}
```

## Verwendungsbeispiele

### Neue Datei erstellen
```bash
$ novax
→ Chat with Claude
→ create src/app.js
[Editor öffnet sich]
[Speichern und schließen]
✓ Datei erstellt: src/app.js
```

### Datei bearbeiten
```bash
You: edit src/app.js
[Editor öffnet sich mit aktuellem Inhalt]
[Änderungen machen]
✓ Datei aktualisiert: src/app.js
```

### Frage stellen
```bash
You: Wie erstelle ich einen REST API mit Node.js?
Claude: [Detaillierte Antwort]
```

## Troubleshooting

**NOVAX startet nicht?**
```bash
which novax  # Sollte den Pfad anzeigen
novax --version  # Version prüfen
```

**API-Key funktioniert nicht?**
- Überprüfe den Key auf https://console.anthropic.com
- Stelle sicher, dass der Key korrekt eingegeben wurde
- Prüfe in ~/.novax/config.json ob der Key gespeichert ist

**Editor öffnet nicht?**
- Stelle sicher, dass du einen Standard-Editor hast (nano, vim, etc.)
- Setze EDITOR-Umgebungsvariable: `export EDITOR=nano`

## Keyboard Shortcuts in Menüs

- ⬆️ ⬇️ - Navigieren
- Enter - Auswählen
- Escape - Abbrechen

## Updates

Um NOVAX zu aktualisieren:
```bash
cd /Users/nicolloyd/NovaX
git pull
sudo npm install -g . --force
```

---

**Made with ❤️ by you | Powered by Claude AI**
