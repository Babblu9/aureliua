import { readFileSync } from 'node:fs';

const pages = [
  'index.html',
  'about.html',
  'pathways.html',
  'academics.html',
  'life.html',
  'admission.html',
  'resources.html',
  'contact.html',
];

const forbiddenHost = /https?:\/\/[^\s"'<>]*\.chatgpt\.site/i;
const failures = pages.filter((page) => forbiddenHost.test(readFileSync(page, 'utf8')));

if (failures.length) {
  console.error(`Temporary ChatGPT Site links found in: ${failures.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('No temporary ChatGPT Site links in public pages.');
}
