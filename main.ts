import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/' + readdirSync('/input')[0].replace('in', 'out'), readFileSync('/input/' + readdirSync('/input')[0], 'utf8').replace(/\n$|([^\n])([^\n])/ug, '$2$1') + '\n');
