import { existsSync } from 'node:fs';
import { config, createApp } from './server.js';

if (existsSync('.env')) process.loadEnvFile('.env');
const cfg = config();
if (!cfg.kassaPin) {
  console.error('KASSA_PIN is empty: set it in .env (see .env.example) before starting.');
  process.exit(1);
}
const { app, methods } = createApp(cfg);

app.listen(cfg.port, '0.0.0.0', () => {
  console.log(`QARASHAY is running
  Menu (this computer):  http://localhost:${cfg.port}/?t=1
  Menu (phones, Wi-Fi):  ${cfg.publicUrl}/?t=1
  Kassa:                 http://localhost:${cfg.port}/kassa
  QR codes:              http://localhost:${cfg.port}/qr
  Payments:              Payme ${methods.payme}, Click ${methods.click}`);
});
