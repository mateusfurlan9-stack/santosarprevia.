import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const page = (filename) => fileURLToPath(new URL(filename, import.meta.url));

export default defineConfig({
  base: './',
  input: {
    inicio: page('index.html'),
    duvidas: page('duvidas.html'),
    agendamento: page('agendamento.html'),
  },
});
