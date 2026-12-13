import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = readFileSync(join(root, 'public/logo.svg'));

function render(size, outName) {
  // Match app header charcoal backdrop so icons aren't transparent-on-light.
  const wrapped = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#101512"/>
  ${svg.toString().replace(/<\?xml[^>]*>/, '').replace(/<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}
</svg>`;

  const resvg = new Resvg(wrapped, {
    fitTo: { mode: 'width', value: size },
  });
  const png = resvg.render().asPng();
  writeFileSync(join(root, 'public', outName), png);
  console.log(`wrote public/${outName} (${png.byteLength} bytes)`);
}

render(192, 'icon-192.png');
render(512, 'icon-512.png');
