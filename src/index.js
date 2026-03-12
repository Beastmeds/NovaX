#!/usr/bin/env node

import chalk from 'chalk';
import inquirer from 'inquirer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import { initConfig, getConfig, setApiKey, callNyxionAPI } from './api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const currentDir = process.cwd();

// Config beim Start initialisieren
await initConfig();

// NOVAX Animation
const novaxLogo = [
  "███▄    █  ▒█████   ██▒   █▓ ▄▄▄      ▒██   ██▒",
  " ██ ▀█   █ ▒██▒  ██▒▓██░   █▒▒████▄    ▒▒ █ █ ▒░",
  "▓██  ▀█ ██▒▒██░  ██▒ ▓██  █▒░▒██  ▀█▄  ░░  █   ░",
  "▓██▒  ▐▌██▒▒██   ██░  ▒██ █░░░██▄▄▄▄██  ░ █ █ ▒ ",
  "▒██░   ▓██░░ ████▓▒░   ▒▀█░   ▓█   ▓██▒▒██▒ ▒██▒",
  "░ ▒░   ▒ ▒ ░ ▒░▒░▒░    ░ ▐░   ▒▒   ▓▒█░▒▒ ░ ░▓ ░",
  "░ ░░   ░ ▒░  ░ ▒ ▒░    ░ ░░    ▒   ▒▒ ░░░   ░▒ ░",
  "   ░   ░ ░ ░ ░ ░ ▒       ░░    ░   ▒    ░    ░  ",
  "         ░     ░ ░        ░        ░  ░ ░    ░  "
];

// Animationseffekt
async function animateStart() {
  console.clear();
  
  // Verzögerter Aufbau der Animation
  for (const line of novaxLogo) {
    console.log(chalk.cyan(line));
    await new Promise(resolve => setTimeout(resolve, 80));
  }
  
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Glitch-Effekt
  for (let i = 0; i < 3; i++) {
    console.clear();
    novaxLogo.forEach((line, idx) => {
      if (idx === 4 && i % 2 === 0) {
        console.log(chalk.yellow.bold(line));
      } else {
        console.log(chalk.cyan(line));
      }
    });
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.clear();
  novaxLogo.forEach(line => console.log(chalk.cyan(line)));
  
  console.log('\n' + chalk.bold.cyan('━'.repeat(50)));
  console.log(chalk.green.bold('  Welcome to NovaX '));
  console.log(chalk.cyan('  Your personal AI coding companion'));
  console.log(chalk.bold.cyan('━'.repeat(50)) + '\n');
  
  await new Promise(resolve => setTimeout(resolve, 500));
}

// Hauptmenü
async function mainMenu() {
  const choices = [
    { name: chalk.green('💭 Chat with Nyxion'), value: 'chat' },
    { name: chalk.blue('📝 Create New Project'), value: 'project' },
    { name: chalk.yellow('📚 View Documentation'), value: 'docs' },
    { name: chalk.magenta('⚙️  Settings'), value: 'settings' },
    { name: chalk.red('❌ Exit'), value: 'exit' }
  ];

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: choices,
      pageSize: 10
    }
  ]);

  return action;
}

// Chat-Simulation
async function chatMode() {
  console.log('\n' + chalk.bold.cyan('💭 Chat Mode - Nyxion AI'));
  console.log(chalk.gray('Befehle: "create [dateiname]", "edit [dateiname]", "read [dateiname]", "back"\n'));
  
  while (true) {
    const { message } = await inquirer.prompt([
      {
        type: 'input',
        name: 'message',
        message: chalk.green('You: '),
        prefix: ''
      }
    ]);

    if (message.toLowerCase() === 'back') {
      break;
    }

    if (message.toLowerCase().startsWith('create ')) {
      await createFile(message.substring(7).trim());
    } else if (message.toLowerCase().startsWith('edit ')) {
      await editFile(message.substring(5).trim());
    } else if (message.toLowerCase().startsWith('read ')) {
      await readFile(message.substring(5).trim());
    } else if (message.trim()) {
      await askNyxion(message);
    }
  }
}

// Projekt erstellen
async function createProject() {
  const { projectName } = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'Project name:',
      default: 'my-app'
    }
  ]);

  console.log(chalk.green.bold('\n✓ Project "' + projectName + '" created!'));
  console.log(chalk.gray('  Located at: ./' + projectName + '\n'));
  
  await new Promise(resolve => setTimeout(resolve, 1000));
}

// Datei erstellen
async function createFile(filename) {
  if (!filename) {
    const { name } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Dateiname:'
      }
    ]);
    filename = name;
  }

  const { content } = await inquirer.prompt([
    {
      type: 'editor',
      name: 'content',
      message: 'Dateiinhalt (Editor öffnet sich):'
    }
  ]);

  try {
    const filepath = path.join(currentDir, filename);
    await fs.writeFile(filepath, content);
    console.log(chalk.green('\n✓ Datei erstellt: ' + filename + '\n'));
  } catch (error) {
    console.log(chalk.red('\n✗ Fehler: ' + error.message + '\n'));
  }
}

// Datei bearbeiten
async function editFile(filename) {
  if (!filename) {
    const { name } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Dateiname:'
      }
    ]);
    filename = name;
  }

  try {
    const filepath = path.join(currentDir, filename);
    const content = await fs.readFile(filepath, 'utf-8');
    
    const { newContent } = await inquirer.prompt([
      {
        type: 'editor',
        name: 'newContent',
        default: content,
        message: 'Bearbeite die Datei:'
      }
    ]);

    await fs.writeFile(filepath, newContent);
    console.log(chalk.green('\n✓ Datei aktualisiert: ' + filename + '\n'));
  } catch (error) {
    console.log(chalk.red('\n✗ Fehler: ' + error.message + '\n'));
  }
}

// Datei lesen
async function readFile(filename) {
  if (!filename) {
    const { name } = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'Dateiname:'
      }
    ]);
    filename = name;
  }

  try {
    const filepath = path.join(currentDir, filename);
    const content = await fs.readFile(filepath, 'utf-8');
    console.log(chalk.cyan('\n' + '─'.repeat(50)));
    console.log(chalk.yellow('📄 ' + filename));
    console.log(chalk.cyan('─'.repeat(50)) + '\n');
    console.log(content);
    console.log('\n' + chalk.cyan('─'.repeat(50)) + '\n');
  } catch (error) {
    console.log(chalk.red('\n✗ Fehler: ' + error.message + '\n'));
  }
}

// Nyxion-API aufrufen
async function askNyxion(question) {
  console.log(chalk.blue('\nNyxion: ') + chalk.gray('Processing...\n'));
  
  const response = await callNyxionAPI(question);
  console.log(chalk.cyan(response) + '\n');
}

// Dokumentation
function showDocs() {
  console.log('\n' + chalk.bold.cyan('📚 NOVAX Documentation'));
  console.log(chalk.gray('───────────────────────\n'));
  console.log(chalk.white('Chat-Befehle:'));
  console.log('  ' + chalk.green('create [dateiname]') + ' - Neue Datei erstellen');
  console.log('  ' + chalk.green('edit [dateiname]') + '   - Datei bearbeiten');
  console.log('  ' + chalk.green('read [dateiname]') + '   - Datei anzeigen');
  console.log('  ' + chalk.green('[beliebige Frage]') + '  - Nyxion etwas fragen\n');
  console.log(chalk.white('Features:'));
  console.log('  🤖 Nutzt ausschließlich dein Nyxion-Modell (Schlüssel ist eingebettet)');
  console.log('  📝 Datei-Management im Terminal\n');
  console.log(chalk.white('Beispiele:'));
  console.log('  create test.js     - Neue JavaScript-Datei');
  console.log('  edit README.md     - Markdown-Datei bearbeiten');
  console.log('  read package.json  - JSON-Datei ansehen');
  console.log('  wie funktioniert async/await? - Frage stellen\n');
}

// Settings
async function showSettings() {
  console.log('\n' + chalk.bold.cyan('⚙️  Settings'));
  console.log(chalk.gray('───────────────────────\n'));
  
  const config = await getConfig();
  const hasApiKey = config?.apiKey ? '✓ Nyxion-Key eingebettet' : '✗ Kein Schlüssel';
  
  console.log(chalk.gray('Current Settings:'));
  console.log('  Authentication: ' + chalk.yellow(hasApiKey));
  console.log('  Model: ' + chalk.yellow(config?.model || 'nyxion-base'));
  console.log('  Theme: ' + chalk.yellow(config?.theme || 'dark'));
  console.log(chalk.gray('\n📝 Hinweis: NOVAX ist so konfiguriert, dass ausschließlich Ihr\n  Nyxion‑Modell verwendet wird.'));

  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to do?',
      choices: [
        'View Current Config',
        'Back'
      ]
    }
  ]);

  if (action === 'View Current Config') {
    const configDir = path.join(process.env.HOME, '.novax');
    console.log(chalk.gray('\nConfig location: ' + configDir + '/config.json'));
    
    try {
      const configContent = await fs.readFile(path.join(configDir, 'config.json'), 'utf-8');
      console.log(chalk.cyan('\n' + configContent + '\n'));
    } catch (e) {
      console.log(chalk.red('Config-Datei nicht lesbar\n'));
    }
  }
}

// Hauptloop
async function start() {
  await animateStart();

  let running = true;
  
  while (running) {
    const action = await mainMenu();

    switch(action) {
      case 'chat':
        await chatMode();
        break;
      case 'project':
        await createProject();
        break;
      case 'docs':
        showDocs();
        await new Promise(resolve => setTimeout(resolve, 2000));
        break;
      case 'settings':
        await showSettings();
        break;
      case 'exit':
        console.log('\n' + chalk.yellow('Goodbye! 👋\n'));
        running = false;
        break;
    }
  }
}

// Start
start().catch(console.error);
