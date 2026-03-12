import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const configDir = path.join(os.homedir(), '.novax');
const configFile = path.join(configDir, 'config.json');

// Konfiguration initialisieren (enthält fest eingebetteten Nyxion-Schlüssel)
export async function initConfig() {
  try {
    await fs.mkdir(configDir, { recursive: true });
    
    try {
      await fs.access(configFile);
    } catch {
      const defaultConfig = {
        // permanently use the Nyxion key provided by the user
        apiKey: 'nyx_0RMf7oCBIIrNr_9j7xBo-1xOYd8nZZz9BWeacnqonuI',
        model: 'nyxion-base',
        theme: 'dark'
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

// API-Key speichern (nicht erlaubt – Nyxion–Key ist fest vorgegeben)
export async function setApiKey(apiKey) {
  console.log('Dieser Build verwendet ausschließlich einen eingebetteten Nyxion-Key; eine Änderung ist nicht möglich.');
  return false;
}

// Nyxion chat API aufrufen – ausschließlich Nyxion im Einsatz
// API key kommt ausschließlich aus der Konfiguration (statisch eingebettet).
export async function callNyxionAPI(message) {
  // always use Nyxion with the configured key; other providers disabled
  const config = await getConfig();
  const model = config?.model || 'nyxion-base';
  const apiKey = config?.apiKey || '';
  if (!apiKey) {
    return 'Fehler: kein Nyxion-Schlüssel konfiguriert';
  }
  return await callNyxionAPIInternal(message, model, apiKey);
}


// Nyxion custom API support (internal)
async function callNyxionAPIInternal(message, model, apiKey) {
  try {
    const response = await fetch('https://nyxionai.onrender.com/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        message: message
      })
    });

    const data = await response.json();
    if (data.error) {
      return 'Nyxion API Fehler: ' + (data.error.message || JSON.stringify(data.error));
    }

    // Nyxion returns an `answer` field; fall back to other common shapes
    return data.answer || data.choices?.[0]?.message?.content || data.response || data.text || 'Keine Antwort erhalten';
  } catch (error) {
    return 'Erreur bei Nyxion-Verbindung: ' + error.message;
  }
}

// Legacy code for alternate APIs has been removed. NOVAX now always uses the Nyxion endpoint.