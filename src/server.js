import http from 'http';
import url from 'url';
import { callClaudeAPI } from './api.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3333;

// Session Management
const sessions = new Map();

function generateSessionId() {
  return crypto.randomBytes(16).toString('hex');
}

function getOrCreateSession(sessionId) {
  if (!sessionId || !sessions.has(sessionId)) {
    sessionId = generateSessionId();
    sessions.set(sessionId, {
      id: sessionId,
      history: [],
      currentDir: process.cwd(),
      createdAt: new Date(),
    });
  }
  return sessions.get(sessionId);
}

// NOVAX ASCII Art
const novaxLogo = `
███▄    █  ▒█████   ██▒   █▓ ▄▄▄      ▒██   ██▒
 ██ ▀█   █ ▒██▒  ██▒▓██░   █▒▒████▄    ▒▒ █ █ ▒░
▓██  ▀█ ██▒▒██░  ██▒ ▓██  █▒░▒██  ▀█▄  ░░  █   ░
▓██▒  ▐▌██▒▒██   ██░  ▒██ █░░░██▄▄▄▄██  ░ █ █ ▒ 
▒██░   ▓██░░ ████▓▒░   ▒▀█░   ▓█   ▓██▒▒██▒ ▒██▒
░ ▒░   ▒ ▒ ░ ▒░▒░▒░    ░ ▐░   ▒▒   ▓▒█░▒▒ ░ ░▓ ░
░ ░░   ░ ▒░  ░ ░ ░ ▒       ░░    ░   ▒    ░    ░  
   ░   ░ ░ ░ ░ ░ ▒       ░░    ░   ▒    ░    ░  
         ░     ░ ░        ░        ░  ░ ░    ░  
`;

// Web UI HTML
function getWebUI() {
  return `
<!DOCTYPE html>
<html lang="de">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NOVAX - Claude Code Edition</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background: #0d1117;
            color: #c9d1d9;
            font-family: 'Monaco', 'Courier New', monospace;
            height: 100vh;
            display: flex;
            overflow: hidden;
        }
        
        .container {
            display: flex;
            width: 100%;
            height: 100%;
        }
        
        .sidebar {
            width: 250px;
            background: #161b22;
            border-right: 1px solid #30363d;
            padding: 20px;
            overflow-y: auto;
        }
        
        .sidebar h3 {
            color: #58a6ff;
            margin-bottom: 15px;
            font-size: 14px;
            text-transform: uppercase;
        }
        
        .menu-item {
            padding: 10px 15px;
            margin: 5px 0;
            background: #0d1117;
            border: 1px solid #30363d;
            border-radius: 6px;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .menu-item:hover {
            background: #1c2128;
            border-color: #58a6ff;
            color: #58a6ff;
        }
        
        .main {
            flex: 1;
            display: flex;
            flex-direction: column;
        }
        
        .header {
            background: #161b22;
            border-bottom: 1px solid #30363d;
            padding: 15px 20px;
            text-align: center;
        }
        
        .logo {
            font-family: monospace;
            font-size: 10px;
            line-height: 1.2;
            color: #58a6ff;
            white-space: pre;
            overflow: hidden;
        }
        
        .content {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
        }
        
        .chat-message {
            margin: 10px 0;
            padding: 10px;
            border-radius: 4px;
            word-wrap: break-word;
        }
        
        .user-msg {
            background: #0d3a66;
            border-left: 3px solid #58a6ff;
            color: #58a6ff;
        }
        
        .claude-msg {
            background: #1c3a1c;
            border-left: 3px solid #3fb950;
            color: #3fb950;
        }
        
        .error-msg {
            background: #3a1616;
            border-left: 3px solid #f85149;
            color: #f85149;
        }
        
        .input-area {
            background: #161b22;
            border-top: 1px solid #30363d;
            padding: 15px 20px;
            display: flex;
            gap: 10px;
        }
        
        .input-area input {
            flex: 1;
            background: #0d1117;
            border: 1px solid #30363d;
            color: #c9d1d9;
            padding: 10px 15px;
            border-radius: 6px;
            font-family: 'Monaco', 'Courier New', monospace;
        }
        
        .input-area input:focus {
            outline: none;
            border-color: #58a6ff;
        }
        
        .input-area button {
            background: #238636;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-family: 'Monaco', 'Courier New', monospace;
            transition: background 0.2s;
        }
        
        .input-area button:hover {
            background: #2ea043;
        }
        
        .loading {
            color: #8b949e;
            font-style: italic;
        }
        
        .menu-button {
            width: 100%;
            text-align: left;
            background: #238636;
            color: white;
            padding: 10px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            margin: 5px 0;
            transition: background 0.2s;
        }
        
        .menu-button:hover {
            background: #2ea043;
        }
        
        .status {
            padding: 10px;
            background: #0d1117;
            border-top: 1px solid #30363d;
            font-size: 12px;
            color: #8b949e;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="sidebar">
            <h3>📋 Menü</h3>
            <button class="menu-button" onclick="selectMenu('chat')">💭 Chat</button>
            <button class="menu-button" onclick="selectMenu('create')">📝 Create File</button>
            <button class="menu-button" onclick="selectMenu('edit')">✏️ Edit File</button>
            <button class="menu-button" onclick="selectMenu('read')">📖 Read File</button>
            <button class="menu-button" onclick="selectMenu('help')">📚 Help</button>
            <button class="menu-button" onclick="selectMenu('clear')" style="background:#f85149;">🗑️ Clear</button>
        </div>
        
        <div class="main">
            <div class="header">
                <div class="logo">${novaxLogo.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
                <p style="margin-top:10px; color:#8b949e; font-size:12px;">Remote Web Interface</p>
            </div>
            
            <div class="content" id="content">
                <div class="chat-message claude-msg">
                    Welcome to NOVAX! Type your message below or click menu buttons.
                </div>
            </div>
            
            <div class="input-area">
                <input 
                    type="text" 
                    id="input" 
                    placeholder="Your message or command..." 
                    onkeypress="if(event.key==='Enter') sendMessage()"
                >
                <button onclick="sendMessage()">Send</button>
            </div>
            
            <div class="status">
                <span id="status">Ready</span>
            </div>
        </div>
    </div>

    <script>
        let currentMode = 'chat';
        
        async function sendMessage() {
            const input = document.getElementById('input');
            const message = input.value.trim();
            
            if (!message) return;
            
            addMessage('user', message);
            input.value = '';
            setStatus('Processing...');
            
            try {
                const response = await fetch('/api/session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message, mode: currentMode })
                });
                
                const data = await response.json();
                
                if (data.error) {
                    addMessage('error', data.error);
                } else {
                    addMessage('claude', data.response);
                }
            } catch (error) {
                addMessage('error', 'Error: ' + error.message);
            }
            
            setStatus('Ready');
        }
        
        function selectMenu(mode) {
            currentMode = mode;
            
            switch(mode) {
                case 'chat':
                    addMessage('claude', 'Chat Mode. Ask me anything!');
                    break;
                case 'create':
                    const filename = prompt('Filename:');
                    if (filename) {
                        const content = prompt('Content:');
                        sendCommand('create', { filename, content });
                    }
                    break;
                case 'edit':
                    const file = prompt('Filename to edit:');
                    if (file) {
                        const content = prompt('New content:');
                        sendCommand('edit', { filename: file, content });
                    }
                    break;
                case 'read':
                    const readFile = prompt('Filename to read:');
                    if (readFile) {
                        sendCommand('read', { filename: readFile });
                    }
                    break;
                case 'help':
                    addMessage('claude', 'Commands: create [file], edit [file], read [file], or ask any question!');
                    break;
                case 'clear':
                    document.getElementById('content').innerHTML = '';
                    addMessage('claude', 'Chat cleared!');
                    break;
            }
        }
        
        async function sendCommand(cmd, data) {
            addMessage('user', cmd + ' ' + JSON.stringify(data));
            setStatus('Processing...');
            
            try {
                const response = await fetch('/api/session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ command: cmd, ...data })
                });
                
                const result = await response.json();
                
                if (result.error) {
                    addMessage('error', result.error);
                } else {
                    addMessage('claude', result.message || result.content || JSON.stringify(result));
                }
            } catch (error) {
                addMessage('error', 'Error: ' + error.message);
            }
            
            setStatus('Ready');
        }
        
        function addMessage(type, text) {
            const content = document.getElementById('content');
            const msg = document.createElement('div');
            msg.className = 'chat-message ' + type + '-msg';
            msg.textContent = text;
            content.appendChild(msg);
            content.scrollTop = content.scrollHeight;
        }
        
        function setStatus(text) {
            document.getElementById('status').textContent = text;
        }
        
        document.getElementById('input').focus();
    </script>
</body>
</html>
`;
}

const server = http.createServer(async (req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  try {
    // Web UI
    if (pathname === '/' && req.method === 'GET') {
      res.setHeader('Content-Type', 'text/html');
      res.writeHead(200);
      res.end(getWebUI());
      return;
    }

    // Session-basierte API
    if (pathname === '/api/session' && req.method === 'POST') {
      let body = '';
      await new Promise((resolve) => {
        req.on('data', chunk => body += chunk);
        req.on('end', resolve);
      });

      const data = JSON.parse(body);
      const sessionId = query.session;
      const session = getOrCreateSession(sessionId);

      let response = {};

      if (data.command === 'create') {
        const filePath = path.join(session.currentDir, data.filename);
        await fs.mkdir(path.dirname(filePath), { recursive: true });
        await fs.writeFile(filePath, data.content || '');
        response = { message: '✓ File created: ' + data.filename, sessionId: session.id };
      } else if (data.command === 'edit') {
        const filePath = path.join(session.currentDir, data.filename);
        await fs.writeFile(filePath, data.content);
        response = { message: '✓ File updated: ' + data.filename, sessionId: session.id };
      } else if (data.command === 'read') {
        const filePath = path.join(session.currentDir, data.filename);
        const content = await fs.readFile(filePath, 'utf-8');
        response = { content: content, sessionId: session.id };
      } else if (data.message) {
        const claude = await callClaudeAPI(data.message);
        session.history.push({ role: 'user', content: data.message });
        session.history.push({ role: 'claude', content: claude });
        response = { response: claude, sessionId: session.id };
      } else {
        response = { error: 'Invalid request' };
      }

      res.setHeader('Content-Type', 'application/json');
      res.writeHead(200);
      res.end(JSON.stringify(response));
      return;
    }

    // REST API Info
    if (pathname === '/api/info' && req.method === 'GET') {
      res.setHeader('Content-Type', 'application/json');
      res.writeHead(200);
      res.end(JSON.stringify({
        message: 'NOVAX - Claude Code Edition',
        version: '1.0.0',
        endpoints: {
          'GET /': 'Web UI',
          'POST /api/session': 'Session-based API (für curl & Web)',
          'POST /chat': 'Direct Chat (legacy)',
          'GET /health': 'Health check'
        },
        curlExamples: {
          chat: 'curl -X POST http://localhost:3333/api/session -H "Content-Type: application/json" -d \'{"message":"Hallo Claude"}\'',
          create: 'curl -X POST http://localhost:3333/api/session -H "Content-Type: application/json" -d \'{"command":"create","filename":"test.js","content":"console.log(1)"}\'',
          edit: 'curl -X POST http://localhost:3333/api/session -H "Content-Type: application/json" -d \'{"command":"edit","filename":"test.js","content":"console.log(2)"}\'',
          read: 'curl -X POST http://localhost:3333/api/session -H "Content-Type: application/json" -d \'{"command":"read","filename":"test.js"}\''
        }
      }, null, 2));
      return;
    }

    // Chat (legacy)
    if (pathname === '/chat' && (req.method === 'POST' || req.method === 'GET')) {
      let message = '';

      if (req.method === 'GET') {
        message = query.message || '';
      } else {
        await new Promise((resolve) => {
          let body = '';
          req.on('data', chunk => body += chunk);
          req.on('end', () => {
            try {
              const data = JSON.parse(body);
              message = data.message || '';
            } catch (e) {
              message = body;
            }
            resolve();
          });
        });
      }

      if (!message) {
        res.setHeader('Content-Type', 'application/json');
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'message parameter required' }));
        return;
      }

      const response = await callClaudeAPI(message);
      res.setHeader('Content-Type', 'application/json');
      res.writeHead(200);
      res.end(JSON.stringify({
        message: message,
        response: response,
        timestamp: new Date().toISOString()
      }));
      return;
    }

    // Health check
    if (pathname === '/health' && req.method === 'GET') {
      res.setHeader('Content-Type', 'application/json');
      res.writeHead(200);
      res.end(JSON.stringify({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
      }));
      return;
    }

    // 404
    res.setHeader('Content-Type', 'application/json');
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Endpoint not found' }));

  } catch (error) {
    console.error('Server error:', error);
    res.setHeader('Content-Type', 'application/json');
    res.writeHead(500);
    res.end(JSON.stringify({ error: 'Internal server error: ' + error.message }));
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(novaxLogo);
  console.log('\n🚀 NOVAX Server läuft!');
  console.log(`🌐 Web UI:  http://localhost:${PORT}`);
  console.log(`📡 API:     http://localhost:${PORT}/api/session`);
  console.log('\n📚 API Endpoints:');
  console.log(`  GET    /              - Web UI (wie terminal novax)`);
  console.log(`  POST   /api/session   - Session API (für curl & Web)`);
  console.log(`  POST   /chat          - Direct Chat (legacy)`);
  console.log(`  GET    /health        - Status Check`);
  console.log('\n💻 Curl-Beispiele:');
  console.log(`\n  1. Chat:`);
  console.log(`  curl -X POST http://localhost:${PORT}/api/session \\`);
  console.log(`    -H "Content-Type: application/json" \\`);
  console.log(`    -d '{"message":"Hallo Claude"}'`);
  console.log(`\n  2. Datei erstellen:`);
  console.log(`  curl -X POST http://localhost:${PORT}/api/session \\`);
  console.log(`    -H "Content-Type: application/json" \\`);
  console.log(`    -d '{"command":"create","filename":"test.js","content":"console.log(1)"}'`);
  console.log(`\n  3. Datei lesen:`);
  console.log(`  curl -X POST http://localhost:${PORT}/api/session \\`);
  console.log(`    -H "Content-Type: application/json" \\`);
  console.log(`    -d '{"command":"read","filename":"package.json"}'`);
  console.log('\n🔌 Drücke Ctrl+C zum Beenden\n');
});

process.on('SIGINT', () => {
  console.log('\n\n👋 NOVAX Server beendet');
  process.exit(0);
});
