import { crc32, deflateSync } from 'node:zlib';

// Every row describes a scanline of an original 12 × 12 sprite.
const sprites = {
  quest: [
    '..YY........', '..ww........', '..oorrRRR...', '..oorrRrrRR.', '..oorrRrrR..', '..oorrRRR...',
    '..oorr......', '..oo........', '..oo........', '..oo........', '.bbbb.......', 'bbbbbb......',
  ],
  check: [
    '............','..........gg','.........gwg','........gwg.','.......gwg..','gg....gwg...',
    'gwg..gwg....','.gwggwg.....','..gwgg......','...gg.......','............','............',
  ],
  map: [
    '....bb....bb','..bbwwb.bbww','bbwwwwbbwwwy','wywwggwywgry','wywgggwyyrry','wygGgwryrwwy',
    'wywwwrwywwwy','wyrrrwwygGwy','wyrwwwwyggwy','wywwyywywwyy','byyybbyyyybb','bb....bbb...',
  ],
  flower: [
    '....yy......','...ywwy.yy..','.yywwwyywwy.','ywwwoowwwwy.','ywyorroryy..','.yyorroryy..',
    '..ywooowwy..','..ywyywwy...','...yGgy..gg.','.gg.Gg.ggG..','..GgGggG....','....Gg......',
  ],
  achievement: [
    '...yyyyyy...','...ywwwwy...','yyywywywyyyy','y.ywwyyyo..y','oyywyoyyooyo','.ooyyyyyoo..',
    '....oyo.....','.....y......','....oyo.....','...yyyyy....','..bbbbbbb...','..ooooooo...',
  ],
  experience: [
    '.....a......','....awa.....','...awwwa....','..awwwaaa...','.awwwaaaAc..','awwwaaAAAcc.',
    '.awaaAAAAcc.','..aaAAAAc...','...aAAAc....','....aAc.....','.....c......','............',
  ],
  pack: [
    '....oooo....','...obbbbo...','..oooooobb..','.oyyyyyyoob.','.oyooooooob.','.oobyyboobb.',
    'boobyyboobbb','booobbooobbb','boooooooobbb','bbooooobbbbb','.bbbbbbbbbb.','............',
  ],
  compass: [
    '....yyyy....','..yywwwwyy..','.ywccccccoy.','.ywccccrccy.','ywccccrrccco','ywcccrrrccco',
    'ywccwwwcccco','ywccwwccccco','.ycwcccccoy.','.yoccccccoo.','..oooooooo..','....oooo....',
  ],
};
const palette = {
  w: 'fff3ce', y: 'ffd36a', Y: 'ffe995', o: 'd78a37', b: '874730',
  r: 'ff7255', R: 'ad3432', g: 'acf06c', G: '44875c', a: '87f7e0', A: '2bbbaa', c: '315868',
};
export const itemIcons = ['map', 'flower', 'pack', 'compass', 'experience'];

function uint(value) {
  const bytes = Buffer.alloc(4);
  bytes.writeUInt32BE(value);
  return bytes;
}
function chunk(name, data) {
  const body = Buffer.concat([Buffer.from(name), data]);
  return Buffer.concat([uint(data.length), body, uint(crc32(body))]);
}

// Encode once at build time. Browser scaling uses nearest-neighbour pixels.
function png(rows) {
  const pixels = Buffer.alloc(12 * 49);
  rows.forEach((line, y) => {
    if (line.length !== 12) throw new Error('像素行宽应为 12');
    [...line].forEach((key, x) => {
      if (key !== '.') pixels.write(palette[key] + 'ff', 49 * y + 1 + x * 4, 4, 'hex');
    });
  });
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([uint(12), uint(12), Buffer.from([8, 6, 0, 0, 0])])),
    chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0)),
  ]).toString('base64');
}
export const icons = Object.entries(sprites).map(([name, rows]) =>
  '.sprite.' + name + '{background-image:url(data:image/png;base64,' + png(rows) + ')}'
).join('\n');
