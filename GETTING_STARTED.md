# 🚀 NOVAX - Getting Started Guide

Willkommen zu NOVAX! Dein persönlicher Claude-powered Coding-Assistent, der direkt in deinem Terminal lebt.

## ⚡ Quick Start (2 Minuten)
### 0. Installation (einmalig)
```bash
# Falls noch nicht global installiert:
cd /Users/nicolloyd/NovaX
sudo npm install -g .

# Prüfe, ob der Befehl in deinem PATH ist:
which novax   # sollte /usr/local/bin/novax oder ähnliches zurückgeben

# Wenn nicht, füge NPM globals zu PATH hinzu:
# z.B. in ~/.zshrc:
# export PATH="$(npm prefix -g)/bin:$PATH"
```

> **Optional:** Wenn du den Code online speichern willst, erstelle ein GitHub-Repo und
> pushe das Projekt wie im README beschrieben. So kannst du später von überall klonen.
### NOVAX auf anderem Rechner einrichten

Du kannst einfach den Ordner kopieren oder das Repository auf dem neuen
Computer klonen und anschließend die gleichen Installationsschritte ausführen:

```bash
# Beispiel mit Git:
git clone https://github.com/<dein-konto>/novax.git
cd novax
npm install
sudo npm install -g .

# oder Verzeichnis per USB/Netzwerk übertragen und dann `npm install` laufen lassen
```
### 1. NOVAX starten
```bash
novax
```

Das war's! Die Anwendung startet mit einer epischen Animation.

### 2. Menü navigieren
```
? What would you like to do?
  ❯ 💭 Chat with Claude
    📝 Create New Project
    📚 View Documentation
    ⚙️  Settings
    ❌ Exit
```

Nutze die **Pfeiltasten** ⬆️ ⬇️ um zu navigieren und **Enter** zum Auswählen.

## 💬 Erste Schritte im Chat

> **Hinweis:** Node-Anfragen an Puter.js können aufgrund von Beschränkungen (403 Forbidden) blockiert werden. Verwende in diesem Fall die Web‑UI (siehe unten) oder konfiguriere einen eigenen Claude API-Key in den Einstellungen, damit die KI korrekt antwortet.



### Text eingeben
```
You: Erkläre mir kurz, was JavaScript ist
Claude: JavaScript ist eine Programmiersprache...
```

### Datei erstellen
```
You: create hello.js
[Editor öffnet sich]
[Code schreiben und speichern]
✓ Datei erstellt: hello.js
```

### Datei bearbeiten
```
You: edit hello.js
[Editor mit aktuellem Inhalt]
[Änderungen machen und speichern]
✓ Datei aktualisiert: hello.js
```

### Datei anschauen
```
You: read package.json
[Dateiinhalt wird angezeigt]
```

## 🔧 Konfiguration

### API-Key & Modell (Optional)
NOVAX funktioniert ohne Setup! 🎉 Es nutzt standardmäßig Puter.js für kostenlosen Claude-Zugang.

> Beispiel mit apifree API-Key:
> ```bash
> export API_KEY="sk-pCjcnTjTQQknr65YRh074Watd6s1X"
> export USE_APIFREE=1
> ```
> Dadurch wird das Modell `anthropic/claude-opus-4.6` über den apifree-Proxy angesprochen.


**apifree nutzen**: Falls du den Apifree‑Proxy verwenden möchtest, setze `USE_APIFREE=1` in deiner Umgebung oder `useApifree: true` in `~/.novax/config.json`. Damit werden Anfragen an `https://api.apifree.ai/v1/chat/completions` gesendet und das Modell `anthropic/claude-opus-4.6` wird unterstützt.

**Eigener Claude API-Key**

- Trage ihn in NOVAX ein: `novax` → `⚙️  Settings` → `Set API Key`.
- Oder exportiere als Umgebungsvariable (z.B. in `.zshrc`):
  ```bash
  export API_KEY="sk-XXXX"
  ```

**Modell wählen**

Standardmodell ist `claude-3-5-sonnet-20241022`. Du kannst auch ein neueres Modell verwenden, z.B.: 

- `anthropic/claude-opus-4.6` (empfohlen)  
- `claude-sonnet-4.6`  
- `claude-opus-4-5`, `claude-haiku-4-5` usw.

Modell in Settings ändern oder per Umgebung:
```bash
export CLAUDE_MODEL="anthropic/claude-opus-4.6"
```

### Konfigurationsdatei
Die Datei liegt unter `~/.novax/config.json` und enthält etwa:

```json
{
  "apiKey": "sk-XXXX",
  "model": "anthropic/claude-opus-4.6",
  "theme": "dark"
}
```

Du kannst sie manuell editieren, anstatt die Settings zu verwenden.

## 📚 Beispiele

### Beispiel 1: Simple Frage
```bash
$ novax
→ 💭 Chat with Claude
You: Was ist die Fibonacci-Reihe?
Claude: Die Fibonacci-Reihe ist eine mathematische Sequenz...
```

### Beispiel 2: Code-Hilfe
```bash
You: Zeige mir ein JavaScript Promise-Beispiel
Claude: 
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fehler:', error);
  }
}
```

### Beispiel 3: Projekt-Struktur
```bash
You: create src/main.js
[Editor]
console.log("Hello NOVAX!");
[Speichern]

You: create package.json
[Editor]
{
  "name": "my-app",
  "version": "1.0.0"
}
[Speichern]

You: read src/main.js
console.log("Hello NOVAX!");
```

## 🎨 Verfügbare Befehle im Chat

| Befehl | Funktion |
|--------|----------|
| `create [name]` | Neue Datei erstellen |
| `edit [name]` | Datei bearbeiten |
| `read [name]` | Datei lesen |
| `[beliebige Frage]` | Claude etwas fragen |
| `back` | Zum Hauptmenü |

## 🌐 Verschiedene Claude-Modelle

NOVAX unterstützt alle Claude-Modelle via Puter.js:

- `claude-sonnet-4-6` ⭐ (Default - schnell & intelligent)
- `claude-opus-4-6` 🚀 (Am mächtigsten)
- `claude-haiku-4-5` ⚡ (Schnellstes, für einfache Aufgaben)
- `claude-opus-4-5`
- Und mehr...

**Modell wechseln (in Zukunft):**
```bash
You: use claude-opus-4-6
→ Modell gewechselt zu claude-opus-4-6
```

## 🔑 API-Authentifizierung

### Option 1: Puter.js (Empfohlen - Kostenlos!)
- ✅ Keine API-Keys nötig
- ✅ Kostenlos & unbegrenzt
- ✅ Keine Registrierung erforderlich
- **Standard in NOVAX**

### Option 2: Claude API (Anthropic)
- Dein eigener API-Key von https://console.anthropic.com
- Bessere Kontrolle über Usage
- Gebunden an dein Account-Limit

## 🆘 Häufige Probleme

### NOVAX startet nicht
```bash
# Überprüfe Installation
which novax

# Versuche neu zu installieren
sudo npm install -g /Users/nicolloyd/NovaX --force
```

### Chat antwortet nicht
```bash
# Überprüfe Internetverbindung
ping api.anthropic.com

# oder nutze Puter.js (sollte funktionieren)
# Öffne Settings und prüfe API-Key
```

### Editor funktioniert nicht
```bash
# Stelle sicher, dass ein Editor verfügbar ist
which nano
which vim

# Setze deinen Standard-Editor
export EDITOR=nano
```

### Datei-Operationen schlagen fehl
```bash
# Überprüfe ob du Schreibrechte hast
ls -la ./
chmod +x .  # Falls nötig
```

## 📖 Weitere Ressourcen

- **Claude Docs:** https://docs.anthropic.com
- **Puter.js Docs:** https://docs.puter.com
- **NOVAX GitHub:** (Dein lokales Projekt)

## 🚀 Tipps für Power User

### Alias erstellen
```bash
# In ~/.zshrc oder ~/.bash_profile hinzufügen
alias nx="novax"
```

Dann kannst du einfach `nx` starten!

### In mehreren Tabs arbeiten
```bash
# Terminal 1
novax

# Terminal 2
read my-file.js  # Datei lesen während NOVAX läuft
```

### Mit anderen Tools kombinieren
```bash
# NOVAX mit VS Code öffnen
novax
# Danach im Editor:
code .

# Oder umgekehrt:
code .
# Dann Terminal öffnen und novax eingeben
```

## 💡 Best Practices

1. **Kurze & klare Fragen stellen**
   ```
   ❌ Was kannst du alles machen?
   ✅ Zeige mir ein Hello World in Python
   ```

2. **Kontext geben**
   ```
   ❌ Das funktioniert nicht
   ✅ Mein JavaScript Promise wirft einen Error - kannst du mir helfen?
   ```

3. **Dateien strukturieren**
   ```
   create src/app.js
   create src/utils.js
   create README.md
   ```

4. **Backups machen**
   ```
   # Bevor du wichtige Dateien editierst
   cp meine-datei.js meine-datei.js.backup
   ```

## 🎓 Nächste Schritte

1. ✅ NOVAX starten: `novax`
2. ✅ Mit Chat experimentieren
3. ✅ Erste Datei erstellen: `create test.js`
4. ✅ Claude-Fragen stellen
5. ✅ Settings erforschen

---

**Viel Spaß mit NOVAX! 🎉**

*Made with ❤️ | Powered by Claude & Puter.js*
