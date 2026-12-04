import {chromium} from '@playwright/test';
import {mkdir,writeFile} from 'node:fs/promises';
const out=process.env.REVIEW_DIR||'review';await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
const page=await browser.newPage({reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
const report=[];
for(const [width,height] of [[1440,1000],[1024,768],[768,1024],[360,640],[390,844],[430,932]]){
 await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:5173');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:`${out}/${width}x${height}.png`,fullPage:true});
 report.push({width,height,overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),chipScroll:await page.locator('.material-filters').evaluate(el=>({client:el.clientWidth,scroll:el.scrollWidth}))});
}
await page.setViewportSize({width:1440,height:1000});await page.getByRole('button',{name:/Gunakan mode/}).click();await page.screenshot({path:`${out}/dark-desktop.png`,fullPage:true});
await page.setViewportSize({width:390,height:844});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:`${out}/dark-mobile.png`,fullPage:true});
await page.getByRole('searchbox').fill('BING-6.1');await page.pdf({path:`${out}/cetak.pdf`,preferCSSPageSize:true,printBackground:true});
function contrast(a,b){const lum=h=>{const s=h.match(/[a-f\d]{2}/gi).map(c=>parseInt(c,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return s[0]*.2126+s[1]*.7152+s[2]*.0722;};const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
const contrasts=[];
for(const theme of ['light','dark']){
 await page.emulateMedia({media:'screen'});await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
 const vars=await page.evaluate(()=>{const s=getComputedStyle(document.documentElement);return Object.fromEntries(['bg','bg-end','surface','surface-raised','plum','magenta','text','muted','success','soft'].map(v=>[v,s.getPropertyValue('--'+v).trim()]));});
 for(const fg of ['plum','magenta','text','muted','success'])for(const bg of ['bg','bg-end','surface','surface-raised','soft']) contrasts.push({theme,fg,bg,ratio:+contrast(vars[fg],vars[bg]).toFixed(2)});
}
await writeFile(`${out}/review.json`,JSON.stringify({report,errors,contrasts},null,2));await browser.close();
console.log(JSON.stringify({report,errors,contrastFailures:contrasts.filter(c=>c.ratio<4.5)},null,2));
