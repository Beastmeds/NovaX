# 🌐 NOVAX Remote Access Guide

Mit NOVAX Server kannst du von jedem Computer im Netzwerk auf Claude zugreifen!

## 🚀 Server starten

```bash
npm run server
```

Output:
```
🚀 NOVAX Server läuft!
📡 http://0.0.0.0:3333
📡 http://localhost:3333
📡 http://<deine-ip>:3333
```

## 💡 Deine IP-Adresse finden

### macOS / Linux
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

Beispiel Output: `192.168.1.100`

### Windows
```bash
ipconfig
```

Suche nach "IPv4-Adresse"

## 📡 Curl-Beispiele

> **Hinweis:** Node-Anfragen an Puter.js werden oft mit 403 Forbidden abgelehnt. Wenn du deswegen keine Antworten bekommst, nutze die Web‑UI im Browser (öffnet Puter.js korrekt) oder setze einen Anthropic API-Key in den Einstellungen.


### 1. Chat mit Claude (einfach)

```bash
# Von lokalem Computer
curl http://localhost:3333/chat?message=Hallo%20Claude

# Oder mit POST
curl -X POST http://localhost:3333/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Erklär mir Python"}'
```

### 2. Chat vom anderen Computer

```bash
# Ersetze 192.168.1.100 mit deiner IP!
curl http://192.168.1.100:3333/chat?message=Wie%20funktioniert%20JavaScript
```

### 3. Datei erstellen

```bash
curl -X POST http://192.168.1.100:3333/file/create \
  -H "Content-Type: application/json" \
  -d '{
    "path": "hello.js",
    "content": "console.log(\"Hallo NOVAX\")"
  }'
```

### 4. Datei lesen

```bash
curl http://192.168.1.100:3333/file/read?path=package.json
```

### 5. Datei bearbeiten

```bash
curl -X POST http://192.168.1.100:3333/file/edit \
  -H "Content-Type: application/json" \
  -d '{
    "path": "hello.js",
    "content": "console.log(\"Updated\")"
  }'
```

### 6. Health Check

```bash
curl http://192.168.1.100:3333/health
```

## 🧬 API Endpoints Übersicht

| Method | Endpoint | Beschreibung |
|--------|----------|-------------|
| GET | `/` | API Info & Dokumentation |
| GET/POST | `/chat` | Chat mit Claude |
| GET | `/file/read` | Datei lesen |
| POST | `/file/create` | Datei erstellen |
| POST | `/file/edit` | Datei bearbeiten |
| GET | `/health` | Server Status |

## 📝 Request/Response Formate

### Chat

**Request:**
```json
{
  "message": "Deine Frage hier"
}
```

**Response:**
```json
{
  "message": "Deine Frage hier",
  "response": "Claude Antwort...",
  "timestamp": "2026-03-01T12:00:00.000Z"
}
```

### File Create

**Request:**
```json
{
  "path": "src/main.js",
  "content": "console.log('test')"
}
```

**Response:**
```json
{
  "message": "File created",
  "path": "src/main.js",
  "size": 22
}
```

### File Read

**Request:**
```
GET /file/read?path=package.json
```

**Response:**
```json
{
  "path": "package.json",
  "content": "{...}",
  "size": 256
}
```

## 🔧 Advanced: In Script verwenden

### Bash Script

```bash
#!/bin/bash

NOVAX_URL="http://192.168.1.100:3333"
MESSAGE="Schreib mir Hello World in Python"

curl -s -X POST "$NOVAX_URL/chat" \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"$MESSAGE\"}" | jq '.response'
```

### Python Script

```python
import requests
import json

novax_url = "http://192.168.1.100:3333"

# Chat
response = requests.post(
    f"{novax_url}/chat",
    json={"message": "Erkläre mir REST APIs"},
    headers={"Content-Type": "application/json"}
)
print(response.json()['response'])

# Datei lesen
response = requests.get(
    f"{novax_url}/file/read",
    params={"path": "README.md"}
)
print(response.json()['content'])

# Datei erstellen
response = requests.post(
    f"{novax_url}/file/create",
    json={
        "path": "test.py",
        "content": "print('Hello from NOVAX')"
    }
)
print(response.json()['message'])
```

### JavaScript/Node.js

```javascript
const fetch = require('node-fetch');

const NOVAX_URL = "http://192.168.1.100:3333";

// Chat
async function askClaude(message) {
  const response = await fetch(`${NOVAX_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  });
  const data = await response.json();
  console.log(data.response);
}

// Datei erstellen
async function createFile(path, content) {
  const response = await fetch(`${NOVAX_URL}/file/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, content })
  });
  const data = await response.json();
  console.log(data.message);
}

askClaude("Hallo Claude!");
```

## 🔐 Sicherheit

⚠️ **Der Server läuft ohne Authentifizierung!**

### Für Produktionsumgebung empfohlen:

1. **Firewall**: Nur interne IPs erlauben
   ```bash
   sudo ufw allow from 192.168.1.0/24 to any port 3333
   ```

2. **API Key hinzufügen** (später implementierbar)

3. **HTTPS verwenden** (mit Reverse Proxy)

4. **Port ändern**:
   ```bash
   PORT=8080 npm run server
   ```

## 🚨 Troubleshooting

### "Cannot GET /"

Server läuft nicht. Starte ihn mit:
```bash
npm run server
```

### "Connection refused"

- Falsche IP-Adresse?
- Firewall blockiert den Port?
- Server läuft auf anderem Port?

```bash
# Prüfe laufende NOVAX Server
lsof -i :3333
```

### "404 Endpoint not found"

- Falscher Endpoint?
- Tipp: GET / aufrufen für alle verfügbaren Endpoints

## 📦 Production Deployment

### Mit PM2 (für permanente Laufzeit)

```bash
# Installieren
npm install -g pm2

# NOVAX Server starten
pm2 start npm --name novax-server -- run server

# Auto-Start nach Reboot
pm2 startup
pm2 save

# Status prüfen
pm2 status
pm2 logs novax-server
```

### Mit Docker (optional)

```dockerfile
FROM node:20

WORKDIR /app
COPY . .
RUN npm install

EXPOSE 3333
CMD ["npm", "run", "server"]
```

```bash
docker build -t novax-server .
docker run -p 3333:3333 novax-server
```

---

**NOVAX Server ist jetzt im Netzwerk verfügbar! 🌐**

Viel Spaß beim Zugriff von anderen Computern! 🚀
