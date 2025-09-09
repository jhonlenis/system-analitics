// src/app.js

const registroSistema = require('./registroSistema');
const cliTool = require('./cliTool');
const systemMonitor = require('./systemMonitor');

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('Uso: node src/app.js <comando>');
  console.log('Comandos disponibles: registro, cli, monitor');
  process.exit(1);
}

const comando = args[0].toLowerCase();

switch (comando) {
  case 'registro':
    registroSistema();
    break;
  case 'cli':
    cliTool();
    break;
  case 'monitor':
    systemMonitor();
    break;
  default:
    console.log('Comando no reconocido. Usa: registro, cli, monitor');
    process.exit(1);
}
