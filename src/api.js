import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const configDir = path.join(os.homedir(), '.novax');
const configFile = path.join(configDir, 'config.json');

// Konfiguration initialisieren
export async function initConfig() {
  try {
    await fs.mkdir(configDir, { recursive: true });
    
    try {
      await fs.access(configFile);
    } catch {
      const defaultConfig = {
        apiKey: '',
        model: 'claude-3-5-sonnet-20241022',
        theme: 'dark',
        useApifree: false
      };
      await fs.writeFile(configFile, JSON.stringify(defaultConfig, null, 2));
    }
  } catch (error) {
    console.error('Fehler bei Config-Initialisierung:', error);
  }
}

// Konfiguration laden
export async function getConfig() {
  try {
    const data = await fs.readFile(configFile, 'utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

// API-Key speichern
export async function setApiKey(apiKey) {
  try {
    const config = await getConfig() || {};
    config.apiKey = apiKey;
    await fs.writeFile(configFile, JSON.stringify(config, null, 2));
    return true;
  } catch {
    return false;
  }
}

// Claude API aufrufen - nutzt Puter.js oder direkten API-Key
// API key kann aus der Konfiguration oder aus der Umgebung (API_KEY) kommen.
export async function callClaudeAPI(message) {
  const config = await getConfig();
  const model = config?.model || process.env.CLAUDE_MODEL || 'claude-3-5-sonnet-20241022';

  // Check für env var API_KEY zuerst, dann config
  const apiKey = process.env.API_KEY || config?.apiKey || '';

  if (apiKey) {
    return await callDirectAPI(message, model, apiKey);
  }

  // Fallback: Nutze Puter.js (kostenlos, unbegrenzt)
  return await callPuterAPI(message, model);
}

// Direkte Claude API (Anthropic oder apifree)
async function callDirectAPI(message, model, apiKey) {
  // optionales Flag in config/env um apifree statt Anthropic zu verwenden
  const config = await getConfig();
  const useApifree = process.env.USE_APIFREE === '1' || config?.useApifree;
  
  try {
    if (useApifree) {
      // Apifree expects chat/completions payload
      const response = await fetch('https://api.apifree.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model,
          max_tokens: 1024,
          messages: [
            { role: 'user', content: message }
          ],
          parallel_tool_calls: true,
          stream: false,
          temperature: 1
        })
      });

      const data = await response.json();
      if (data.error) {
        return 'API Fehler: ' + (data.error.message || JSON.stringify(data.error));
      }

      // Apifree wraps text under choices[0].message.content
      return data.choices?.[0]?.message?.content || 'Keine Antwort erhalten';
    } else {
      // Default Anthropic endpoint
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: model,
          max_tokens: 1024,
          messages: [
            { role: 'user', content: message }
          ]
        })
      });

      const data = await response.json();
      
      if (data.error) {
        return 'API Fehler: ' + (data.error.message || 'Unbekannter Fehler');
      }

      return data.content?.[0]?.text || 'Keine Antwort erhalten';
    }
  } catch (error) {
    return 'Verbindungsfehler: ' + error.message;
  }
}

// Puter.js API (kostenlos, keine Keys nötig)
async function callPuterAPI(message, model) {
  try {
    // Puter.js Wrapper - macht HTTP Request zu Puter Backend
    const response = await fetch('https://api.puter.com/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: message,
        model: model || 'claude-sonnet-4-6'
      })
    });

    if (response.status === 403) {
      // Der Public-Endpunkt lässt Node-Anfragen nicht durch.
      // Der Browser-Client (Web‑UI) funktioniert aber, daher weisen wir den Benutzer darauf hin.
      return 'Puter.js hat die Anfrage abgelehnt (403 Forbidden).\n' +
             'Bitte öffne die Web‑UI unter http://localhost:3333 im Browser, um den kostenlosen Claude-Zugriff zu nutzen,\n' +
             'oder setze einen eigenen Anthropic API-Key in Settings.';
    }

    const data = await response.json();
    
    if (data.error) {
      return 'Fehler: ' + (data.error || 'Unbekannter Fehler');
    }

    return data.response || data.message || 'Keine Antwort erhalten';
  } catch (error) {
    // Fallback für Demo ohne echte Puter.js Verbindung
    return getDemoResponse(message);
  }
}

// Demo-Responses wenn Verbindung nicht vorhanden
function getDemoResponse(message) {
  const lowerMsg = message.toLowerCase();
  
  const responses = {
    'hallo': 'Hallo! Ich bin Claude, dein AI-Assistent. Wie kann ich dir helfen?',
    'hello': 'Hello! I\'m Claude, your AI assistant. How can I help?',
    'help': 'Ich kann dir helfen mit:\n  • Code schreiben und erklären\n  • Fragen beantworten\n  • Debugging-Support\n  • Datei-Operationen\n\nWas brauchst du?',
    'who': 'Ich bin Claude, entwickelt von Anthropic. Ein KI-Sprachmodell spezialisiert auf Code und technische Fragen.',
    'what': 'Ich bin NOVAX - Dein persönlicher Claude-powered Coding-Assistent! Ich kann:\n  • Deine Fragen beantworten\n  • Code schreiben und erklären\n  • Dir bei Debugging helfen\n  • Dateien erstellen und bearbeiten\n\nStelle mir einfach eine Frage!',
    'javascript': 'JavaScript ist eine Programmiersprache, die hauptsächlich im Web verwendet wird. Sie ermöglicht interaktive Webseiten und wird auch in Node.js für Server-Entwicklung genutzt.',
    'python': 'Python ist eine beliebte Programmiersprache, bekannt für ihre einfache Syntax. Sie wird für Web-Entwicklung, Data Science, AI und viele andere Bereiche verwendet.',
    'html': 'HTML ist die Markup-Sprache für Webseiten. Sie definiert die Struktur und den Inhalt von Websites.',
  };

  for (const [key, response] of Object.entries(responses)) {
    if (lowerMsg.includes(key)) {
      return response;
    }
  }

  return 'Interessante Frage! Du fragst: "' + message + '"\n\n' +
         'Um vollständige Claude-Antworten zu erhalten, stelle sicher, dass:\n' +
         '1. Du online bist (für Puter.js) oder verwende die Web‑UI im Browser.\n' +
         '2. Oder ein API-Key konfiguriert ist (in Settings)\n\n' +
         'Im Demo-Modus kann ich nur auf bekannte Themen antworten.\n' +
         'Öffne die Web‑UI (http://localhost:3333) für kostenfreien Zugang, ' +
         'oder setze einen Anthropic API-Key für unbegrenzte Antworten.';
}
