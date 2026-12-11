import sharp from 'sharp';import fs from 'node:fs/promises';import {createHash} from 'node:crypto';
const root=process.cwd();const mapping={};
for(const state of ['off','direct','indirect']){mapping[state]=[];for(const width of [440,880]){const bytes=await sharp(root+'/assets/img/evoke/mobile/'+state+'.png').resize({width}).webp({quality:90,effort:6}).toBuffer();const name=state+'-'+width+'w-'+createHash('sha256').update(bytes).digest('hex').slice(0,16)+'.webp';await fs.writeFile(root+'/assets/img/evoke/mobile/'+name,bytes);mapping[state].push('/assets/img/evoke/mobile/'+name);console.log(state,width,bytes.length)}}
console.log(JSON.stringify(mapping,null,2));
