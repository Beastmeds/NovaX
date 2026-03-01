# 🌐 NOVAX mit curl - Terminal-ähnliches Interface

Du kannst jetzt NOVAX mit curl nutzen und dabei die gleiche Erfahrung wie mit `novax` im Terminal haben!

## 🚀 Zwei Optionen:

> **APIFREE nutzen:** Du kannst `USE_APIFREE=1` exportieren oder `useApifree: true` in der Konfiguration setzen, wenn du den apifree Proxy (Claude Opus 4.6) verwenden möchtest. Setze außerdem `API_KEY` auf deinen Schlüssel.


> **Tipp:** Wenn NOVAX direkte Claude-Antworten geben soll, kannst du einen eigenen API-Key setzen via `⚙️ Settings` oder Umgebung `export API_KEY="sk-..."`. Modelle wie `anthropic/claude-opus-4.6` lassen sich ebenfalls per `CLAUDE_MODEL` konfigurieren.


### Option 1: Web-UI im Browser (Einfachste Lösung!)

```bash
# Server starten
npm run server

# Dann Browser öffnen:
http://localhost:3333
```

Du siehst ein Terminal-ähnliches Interface mit:
- 💭 Chat Mode
- 📝 Create File
- ✏️ Edit File
- 📖 Read File
- 📚 Help
- 🗑️ Clear

Alles funktioniert wie `novax` im Terminal! 🎉

### Option 2: Shell-Script für curl (Terminal-Menü)

```bash
# Script starten
./novax-cli.sh

# Oder mit anderer IP:
./novax-cli.sh http://192.168.1.100:3333
```

Das Script zeigt dir ein interaktives Menü genau wie `novax`!

## 💻 Direkt mit curl arbeiten

### Chat-Beispiele

```bash
# Using apifree key (Claude Opus 4.6)
export API_KEY="sk-pCjcnTjTQQknr65YRh074Watd6s1X"
export USE_APIFREE=1

curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Erkläre mir async/await"}'
```


```bash
# Einfache Frage
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Erkläre mir async/await"}'

# Response:
# {"response":"async/await ist...","sessionId":"..."}
```

### Dateien erstellen

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"create","filename":"hello.js","content":"console.log(\"Hello NOVAX\")"}'

# Response:
# {"message":"✓ File created: hello.js","sessionId":"..."}
```

### Dateien lesen

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"read","filename":"hello.js"}'

# Response:
# {"content":"console.log(\"Hello NOVAX\")","sessionId":"..."}
```

### Dateien bearbeiten

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"edit","filename":"hello.js","content":"console.log(\"Updated\")"}'

# Response:
# {"message":"✓ File updated: hello.js","sessionId":"..."}
```

## 🔄 Sessions verwenden

Jede API-Request bekommt eine `sessionId`. Du kannst sie wiederverwenden:

```bash
# Session speichern
SESSION=$(curl -s -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Hallo"}' | grep -o '"sessionId":"[^"]*"' | cut -d'"' -f4)

# Mit gleicher Session neue Frage
curl -X POST "http://localhost:3333/api/session?session=$SESSION" \
  -H "Content-Type: application/json" \
  -d '{"message":"Und was ist Python?"}'
```

## 🛠️ Fortgeschrittene curl-Skripte

### Bash Script für Chat

```bash
#!/bin/bash

API="http://localhost:3333"
SESSION=""

chat() {
    local msg="$1"
    response=$(curl -s -X POST "$API/api/session" \
        -H "Content-Type: application/json" \
        -d "{\"message\":\"$msg\"}")
    
    echo "$response" | grep -o '"response":"[^"]*"' | sed 's/"response":"//' | sed 's/"$//'
    
    SESSION=$(echo "$response" | grep -o '"sessionId":"[^"]*"' | sed 's/"sessionId":"//' | sed 's/"$//')
}

chat "Was ist JavaScript?"
chat "Wie viele Parameter hatte die letzte Frage?"
```

### Python Script

```python
import requests
import json

API = "http://localhost:3333"

def ask_claude(message):
    response = requests.post(
        f"{API}/api/session",
        json={"message": message},
        headers={"Content-Type": "application/json"}
    )
    data = response.json()
    return data['response']

def create_file(filename, content):
    response = requests.post(
        f"{API}/api/session",
        json={"command": "create", "filename": filename, "content": content},
        headers={"Content-Type": "application/json"}
    )
    return response.json()['message']

def read_file(filename):
    response = requests.post(
        f"{API}/api/session",
        json={"command": "read", "filename": filename},
        headers={"Content-Type": "application/json"}
    )
    return response.json()['content']

# Beispiele
print(ask_claude("Hallo Claude!"))
print(create_file("test.js", "console.log(1)"))
print(read_file("test.js"))
```

## 🌐 Remote Access

Nutze deine externe IP statt `localhost`:

```bash
# Finde deine IP:
ifconfig | grep "inet " | grep -v 127.0.0.1

# Beispiel: 192.168.1.100
curl -X POST http://192.168.1.100:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Hallo vom anderen PC!"}'
```

## 📊 Vergleich: Terminal vs curl

| Feature | novax CLI | curl | Web-UI |
|---------|-----------|------|--------|
| **Interaktiv** | ✅ | ⚠️ (Script nötig) | ✅ |
| **Menü-Navigation** | ✅ | ⚠️ (Script) | ✅ |
| **Chat** | ✅ | ✅ | ✅ |
| **Dateien** | ✅ | ✅ | ✅ |
| **Remote-Zugriff** | ❌ | ✅ | ✅ |
| **Browser** | ❌ | ❌ | ✅ |

## ✅ Empfehlung

- **Lokal am PC?** → `novax` (Terminal)
- **Im Browser?** → `http://localhost:3333` (Web-UI)
- **Von anderem PC?** → curl oder Web-UI mit IP
- **Automation?** → curl-Scripts

---

**Viel Spaß! 🚀**
