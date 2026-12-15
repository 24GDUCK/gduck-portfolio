// Safari on iPhone cannot decode .ogg: each recording gets an .m4a twin (AAC) for it.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const dir = 'public/audio';
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.ogg'))) execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `${dir}/${f}`, '-c:a', 'aac', '-b:a', '160k', `${dir}/${f.slice(0, -4)}.m4a`]);
console.log(fs.readdirSync(dir).filter((f) => f.endsWith('.m4a')).length);
