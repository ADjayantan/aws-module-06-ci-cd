import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {release,render} from './release.mjs';
const data=release(process.env.GITHUB_SHA,process.env.GITHUB_RUN_ID);
const page=render(readFileSync('page.html','utf8'),data);
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',page);
