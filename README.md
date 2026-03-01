# NOVAX - Claude Code Edition 🚀

Eine coole CLI-Anwendung mit einer epischen Start-Animation und **kostenfreiem Claude-Zugang via Puter.js**!

## ✨ Features

✅ **Kostenlos & unbegrenzt** - Dank Puter.js keine API-Keys nötig  
✅ **Sofort einsatzbereit** - Einfach `novax` tippen und los geht's  
✅ **Volle Claude-Kraft** - Alle Claude-Modelle verfügbar  
✅ **Datei-Management** - Dateien erstellen, bearbeiten, lesen  
✅ **Interaktives CLI** - Schöne Animations & Menüs  
✅ **Optional API-Key** - Verwende deinen eigenen Anthropic-Key falls gewünscht  

## 🚀 Installation

```bash
cd /Users/nicolloyd/NovaX
npm install
npm install -g .  # oder: sudo npm install -g . --force
```

Falls du NOVAX auf einem anderen Rechner verwenden möchtest, kannst du
das Projekt einfach kopieren oder von einem Git-Repository klonen:

```bash
# falls die Quelle in einem Git-Repo liegt (GitHub, GitLab etc.):
git clone https://github.com/<dein-konto>/novax.git
cd novax
npm install
sudo npm install -g .

# alternativ das Verzeichnis per USB/Netzwerk auf den anderen PC kopieren
# und dort dieselben `npm install`-Schritte ausführen.
```

### 📦 Repository auf GitHub veröffentlichen

Falls du dein Projekt ins Netz stellen möchtest, kannst du es ganz einfach mit
GitHub verbinden. Lege dort zunächst ein neues Repository (z. B. `novax`) an,
dann führe im lokalen Ordner die üblichen Git‑Befehle aus:

```bash
# (nur beim ersten Mal nötig, wir haben das im Beispiel oben bereits getan)
git init
echo "node_modules/" > .gitignore
git add .
git commit -m "Initial commit"

# Remote hinzufügen - ersetze die URL mit deiner tatsächlichen Repo-Adresse
git remote add origin https://github.com/<dein‑konto>/novax.git

# branch umbenennen und pushen
git branch -M main
git push -u origin main
```

Danach ist das Projekt auf GitHub und kann von jedem Rechner mit
`git clone https://github.com/<dein‑konto>/novax.git` heruntergeladen werden.

> **Tipp:** Nach der globalen Installation sollte der Befehl `novax` überall verfügbar sein. Prüfe mit `which novax`. Wenn nichts zurückkommt, füge das globale npm-Bin-Verzeichnis zu deinem PATH (z.B. `export PATH="$(npm prefix -g)/bin:$PATH"` in `~/.zshrc`).
## 💻 Starten

### CLI Mode (Interaktiv)
```bash
novax
```

### Server Mode (Remote-Zugriff)
```bash
npm run server
```

Server läuft dann auf `http://localhost:3333` und ist im Netzwerk verfügbar!

## 🎯 Quick Start

```
novax
→ 💭 Chat with Claude
You: Erkläre mir Promises in JavaScript
Claude: [Claude antwortet mit voller Erklärung]

You: create test.js
[Editor öffnet sich - code schreiben]
✓ Datei erstellt: test.js

You: read test.js
[Inhalt wird angezeigt]
```

## 🤖 Authentifizierung

### Standard: Puter.js (Kostenlos! 🎉)
- ✅ Keine API-Keys nötig
- ✅ Kostenlos & unbegrenzt
- ✅ Keine Registrierung erforderlich
- **Wird standardmäßig verwendet**

### Optional: Eigener Claude API-Key
```
novax → ⚙️  Settings → Set API Key (Anthropic)
→ API-Key von https://console.anthropic.com eingeben
```

## 🌐 Remote Access mit curl

```bash
# Server starten
npm run server

# Von anderem Computer aus (ersetze IP):
curl http://192.168.1.100:3333/chat?message=Hallo%20Claude

# Mit POST:
curl -X POST http://192.168.1.100:3333/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Erkläre mir Python"}'
```

**Vollständiges Guide:** [REMOTE_ACCESS.md](REMOTE_ACCESS.md)

## 📚 Dokumentation

- **Getting Started:** [GETTING_STARTED.md](GETTING_STARTED.md)
- **Setup Guide:** [SETUP.md](SETUP.md)
- **Remote Access:** [REMOTE_ACCESS.md](REMOTE_ACCESS.md)
- **Puter.js Docs:** https://docs.puter.com
- **Claude API:** https://docs.anthropic.com

## 💬 Chat-Befehle

| Befehl | Aktion |
|--------|--------|
| `create [name]` | Neue Datei erstellen |
| `edit [name]` | Datei bearbeiten |
| `read [name]` | Datei anzeigen |
| `[Frage]` | Claude etwas fragen |
| `back` | Zum Menü zurück |

## 🎨 Menü-Navigation

- **⬆️ ⬇️** - Navigieren
- **Enter** - Auswählen  
- **Esc** - Abbrechen

## 🔧 Konfiguration

### API-Key & Modell

NOVAX verwendet standardmäßig Puter.js für kostenlosen Zugriff. Für eigene API-Keys (z.B. `sk-...` von Anthropic) kannst du:

- `novax` → `⚙️ Settings` → `Set API Key`
- oder als Umgebungsvariable: `export API_KEY="sk-..."`

Du kannst auch ein anderes Modell wählen, z.B. `anthropic/claude-opus-4.6` oder `claude-sonnet-4.6`.
Setze es in den Settings oder per Umgebungsvariable:

```bash
export CLAUDE_MODEL="anthropic/claude-opus-4.6"
```

**APIFREE-Unterstützung:**
Füge `USE_APIFREE=1` zu deiner Umgebung hinzu oder setze `useApifree: true` in deiner `~/.novax/config.json`. NOVAX wird dann `https://api.apifree.ai/v1/chat/completions` verwenden, wie in deiner Beispiel‑Curl‑Dokumentation beschrieben.

Konfiguration wird unter `~/.novax/config.json` gespeichert:

```json
{
  "apiKey": "sk-XXXX",
  "model": "anthropic/claude-opus-4.6",
  "theme": "dark"
}
```

Leer gelassener `apiKey` = **Puter.js wird verwendet (kostenlos)** ✨

## 📖 Mehr Infos

- **Getting Started Guide:** `novax` → `📚 View Documentation`
- **Fragen?** Starte NOVAX und frag Claude!

---

**Made with ❤️ | Powered by Claude & Puter.js**

*NOVAX - Dein persönlicher Coding-Assistent, der überall lebt* 🚀

