# NOVAX - Nyxion Edition 🚀

Eine coole CLI-Anwendung mit einer epischen Start-Animation, die **Nyxion direkt integriert**!

## ✨ Features

✅ **Nyxion‑basiert** – die KI ist fest auf dein Nyxion‑Modell konfiguriert
  (Schlüssel eingebettet).  
✅ **Sofort einsatzbereit** – Einfach `novax` tippen und los geht's  
✅ **Datei-Management** – Dateien erstellen, bearbeiten, lesen  
✅ **Interaktives CLI** – Schöne Animationen & Menüs  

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

## 🔐 Unterstützte KI-Anbieter

NOVAX verwendet ausschließlich dein Nyxion-Modell. Eine Auswahl oder
Fallback zu anderen Systemen ist nicht vorgesehen.

- **Nyxion** – der Schlüssel ist fest in der Konfiguration eingebettet (`nyx_…`).
  Du musst nichts einstellen; möchte dein eigenes Setup nutzen, siehe `nyxEndpoint` in
  `~/.novax/config.json` (z.‑B. `https://api.dein-netzwerk/nyxion/v1/chat`).


## 🎯 Quick Start

```
novax
→ 💭 Chat with Nyxion
You: Erkläre mir Promises in JavaScript
Nyxion: [Antwort]

You: create test.js
[Editor öffnet sich - code schreiben]
✓ Datei erstellt: test.js

You: read test.js
[Inhalt wird angezeigt]
```


## 🌐 Remote Access mit curl

```bash
# Server starten
npm run server

# Von anderem Computer aus (ersetze IP):
curl http://192.168.1.100:3333/chat?message=Hallo%20Nyxion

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
- **Nyxion API:** (embedded key, no URL)

## 💬 Chat-Befehle

| Befehl | Aktion |
|--------|--------|
| `create [name]` | Neue Datei erstellen |
| `edit [name]` | Datei bearbeiten |
| `read [name]` | Datei anzeigen |
| `[Frage]` | Nyxion etwas fragen |
| `back` | Zum Menü zurück |

## 🎨 Menü-Navigation

- **⬆️ ⬇️** - Navigieren
- **Enter** - Auswählen  
- **Esc** - Abbrechen



## 📖 Mehr Infos

- **Getting Started Guide:** `novax` → `📚 View Documentation`
- **Fragen?** Starte NOVAX und frag Nyxion!

---


*NOVAX - Dein persönlicher Coding-Assistent, der überall lebt* 🚀

