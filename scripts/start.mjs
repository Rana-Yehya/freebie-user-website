import {cpSync,existsSync} from 'node:fs';
import {spawn} from 'node:child_process';
import path from 'node:path';
const target='.next/standalone';
if(!existsSync(path.join(target,'server.js'))){console.error('Run npm run build first.');process.exit(1)}
cpSync('public',path.join(target,'public'),{recursive:true,force:true});
cpSync('.next/static',path.join(target,'.next/static'),{recursive:true,force:true});
const child=spawn(process.execPath,[path.join(target,'server.js')],{stdio:'inherit',env:process.env});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill(signal));
child.on('exit',code=>process.exit(code??1));
