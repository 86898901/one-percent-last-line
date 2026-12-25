const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = '1%… I see the light… Oh. You left my flashlight on.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n');
