const fs=require('fs'),z=require('zlib');
const parts=['game-01.part', 'game-02.part', 'game-03.part', 'game-04.part'];
fs.writeFileSync('index.html',z.gunzipSync(Buffer.concat(parts.map(p=>fs.readFileSync(p)))));
