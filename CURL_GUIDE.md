# 🌐 NOVAX mit curl - Terminal-ähnliches Interface

Du kannst jetzt NOVAX mit curl nutzen und dabei die gleiche Erfahrung wie mit `novax` im Terminal haben!

**Hinweis:** Der Dienst verwendet immer den eingebetteten Nyxion-Key; zusätzliche Konfigurationen sind nicht nötig.

## 🚀 Optionen

### 1. Web-UI im Browser

```bash
npm run server
# dann öffnen
http://localhost:3333
```

Es erscheint ein Terminal‑ähnliches Interface mit allen bekannten Menüs.

### 2. Shell‑Script (novax-cli.sh)

```bash
./novax-cli.sh             # Standard localhost
./novax-cli.sh http://192.168.1.100:3333  # andere Adresse
```

Das Script spiegelt das interaktive Menü der CLI wider.

## 💻 Direkter Curl-Zugriff

### Chat

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Erkläre mir async/await"}'
```

### Datei erstellen

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"create","filename":"hello.js","content":"console.log(\"Hello NOVAX\")"}'
```

### Datei lesen

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"read","filename":"hello.js"}'
```

### Datei bearbeiten

```bash
curl -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"command":"edit","filename":"hello.js","content":"console.log(\"Updated\")"}'
```

## �� Sessions verwenden

```bash
SESSION=$(curl -s -X POST http://localhost:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Hallo"}' | grep -o '"sessionId":"[^"]*"' | cut -d'"' -f4)

curl -X POST "http://localhost:3333/api/session?session=$SESSION" \
  -H "Content-Type: application/json" \
  -d '{"message":"Und was ist Python?"}'
```

## 🛠️ Beispielskripte

### Bash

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

### Python

```python
import requests

def ask_nyxion(message):
    response = requests.post(
        "http://localhost:3333/api/session",
        json={"message": message},
        headers={"Content-Type": "application/json"}
    )
    return response.json().get('response')

print(ask_nyxion("Hallo Nyxion!"))
```

## 🌐 Remote Access

Nutze deine IP statt `localhost`:

```bash
curl -X POST http://192.168.1.100:3333/api/session \
  -H "Content-Type: application/json" \
  -d '{"message":"Hallo vom anderen PC!"}'
```

## 📊 Vergleich: Terminal vs curl

| Feature | novax CLI | curl | Web-UI |
|---------|-----------|------|--------|

