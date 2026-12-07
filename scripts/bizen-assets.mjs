import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const source = 'C:/Users/yuyah/Pictures/website/kakuyu';
const files = (await fs.readdir(source)).filter(x=>/\.jpg$/i.test(x));
await fs.mkdir('output/bizen',{recursive:true});
const tiles=[];
for(let i=0;i<files.length;i++) {
 const input=path.join(source,files[i]);
 const buf=await sharp(input).rotate().resize(340,220,{fit:'contain',background:'#ddd8ce'}).jpeg().toBuffer();
 const text=Buffer.from(`<svg width="340" height="36"><rect width="340" height="36" fill="#fff"/><text x="8" y="24" font-size="16">${i+1}. ${files[i].replace(/&/g,'&amp;')}</text></svg>`);
 tiles.push({input:buf,left:(i%4)*340,top:Math.floor(i/4)*256},{input:text,left:(i%4)*340,top:Math.floor(i/4)*256+220});
}
await sharp({create:{width:1360,height:Math.ceil(files.length/4)*256,channels:3,background:'#fff'}}).composite(tiles).jpeg().toFile('output/bizen/contact-sheet.jpg');
console.log(files.map((f,i)=>`${i+1}. ${f}`).join('\n'));
const selected={hero:'DSC02235.jpg',hands:'DSC00462.jpg',kiln:'Timeline 3_02_21_57_08.jpg',wood:'Timeline 3_02_12_21_08.jpg',firing:'Timeline 3_02_28_16_16.jpg',clay:'Timeline 3_02_52_12_16.jpg',flame:'DSC02505.jpg',potter:'DSC02288 - コピー (2).jpg'};
await fs.mkdir('public/images/bizen',{recursive:true});
const manifest=[];
for(const [name,file] of Object.entries(selected)){
 const metadata=await sharp(path.join(source,file)).metadata();
 for(const width of [640,1280,1920]) for(const format of ['webp','avif']){
  await sharp(path.join(source,file)).rotate().resize({width,withoutEnlargement:true})[format]({quality:format==='avif'?53:78}).toFile(`public/images/bizen/${name}-${width}.${format}`);
 }
 manifest.push({name,source:file,width:metadata.width,height:metadata.height});
}
await fs.writeFile('output/bizen/assets.json',JSON.stringify(manifest,null,2));
