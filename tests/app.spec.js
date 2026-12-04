import {test,expect} from '@playwright/test';
import {objectives} from '../src/data/kisiKisi.js';
import {discussions} from '../src/data/pembahasan.js';
for(const [width,height] of [[1440,1000],[1024,768],[768,1024],[360,640],[390,844],[430,932]]){
 test(`responsive ${width}x${height}`,async({page})=>{
  await page.setViewportSize({width,height});await page.goto('/');await page.evaluate(()=>document.fonts.ready);
  await expect(page.locator('.tp-card')).toHaveCount(9);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  for(const c of await page.locator('button:visible').all()){const box=await c.evaluate(el=>({height:el.offsetHeight,width:el.offsetWidth}));expect(box.height).toBeGreaterThanOrEqual(44);expect(box.width).toBeGreaterThanOrEqual(44);}
  for(const o of objectives) await expect(page.locator(`[id="${o.code}"] .objective-text`)).toHaveText(o.text);
  for(const o of objectives) await page.getByRole('button',{name:`Buka pembahasan materi ${o.code}`,exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.getByRole('button',{name:'Tabel',exact:true}).click();await expect(page.locator('.tp-table tbody tr')).toHaveCount(9);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 });
}
test('filters, search, focus panel and matrix navigation',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Healthy Food',exact:true}).click();await expect(page.locator('.tp-card')).toHaveCount(3);
 await page.getByRole('button',{name:'Menulis',exact:true}).click();await expect(page.locator('.tp-card')).toHaveCount(1);
 await page.getByRole('button',{name:'Fokus belajar',exact:true}).click();await expect(page.locator('.keywords')).toContainText('teks deskripsi');
 await page.getByRole('searchbox').fill('tidak ditemukan');await expect(page.getByText('Belum ada yang cocok')).toBeVisible();
 await page.getByRole('button',{name:'Hapus semua filter'}).click();await page.getByRole('searchbox').fill('BING-6.8');await expect(page.locator('.tp-card')).toHaveCount(1);
 await page.getByRole('button',{name:'Lompat ke BING-6.4, Menyimak dan Berbicara'}).click();await expect(page.locator('.tp-card')).toHaveCount(9);await expect(page.locator('[id="BING-6.4"]')).toBeFocused();
});
test('progress persists, reset confirms, theme persists',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Sudah dipelajari BING-6.1',exact:true}).click();await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
 await page.reload();await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
 await page.getByRole('button',{name:'Reset',exact:true}).click();await page.getByRole('button',{name:'Batal',exact:true}).click();await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
 await page.getByRole('button',{name:'Reset',exact:true}).click();await page.getByRole('button',{name:'Ya, reset progres'}).click();await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0');
 const before=await page.locator('html').getAttribute('data-theme');await page.getByRole('button',{name:/Gunakan mode/}).click();await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',before==='light'?'dark':'light');
});
test('blocked storage, reduced motion, print includes all objectives',async({browser})=>{
 const context=await browser.newContext({reducedMotion:'reduce'});await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked');}});});
 const page=await context.newPage();await page.goto('/');await expect(page.getByText(/Penyimpanan perangkat tidak tersedia/)).toBeVisible();await page.getByRole('button',{name:'Sudah dipelajari BING-6.1',exact:true}).click();await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
 expect(await page.locator('.tp-card').first().evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 await page.getByRole('searchbox').fill('BING-6.1');await page.emulateMedia({media:'print'});await expect(page.locator('.print-document tbody tr')).toHaveCount(9);await expect(page.locator('.print-document')).toBeVisible();await expect(page.locator('.app-shell')).toBeHidden();await context.close();
});
test('keyboard and print action',async({page})=>{
 await page.goto('/');await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Langsung ke tujuan pembelajaran'})).toBeFocused();await page.keyboard.press('Enter');
 await page.getByRole('button',{name:'Sudah dipelajari BING-6.1',exact:true}).focus();await page.keyboard.press('Space');await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1');
 await page.evaluate(()=>{window.print=()=>{window.printRequested=true;};});await page.getByRole('button',{name:'Cetak kisi-kisi'}).click();expect(await page.evaluate(()=>window.printRequested)).toBe(true);
});
test('touch filters scroll and dark mobile fits',async({browser})=>{
 const context=await browser.newContext({viewport:{width:360,height:640},isMobile:true,hasTouch:true,colorScheme:'dark'});const page=await context.newPage();await page.goto('/');
 await expect(page.locator('html')).toHaveAttribute('data-theme','dark');await page.getByRole('button',{name:'A Visit to the Zoo',exact:true}).tap();await expect(page.locator('.tp-card')).toHaveCount(3);expect(await page.locator('.material-filters').evaluate(el=>el.scrollLeft)).toBeGreaterThan(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await context.close();
});

test('all nine lesson discussions open, explain, and close independently of progress',async({page})=>{
 await page.goto('/');
 for(const o of objectives){
  const lesson=discussions[o.code];
  const panel=page.locator(`[id="lesson-${o.code}"]`);
  await expect(panel).toBeHidden();
  await page.getByRole('button',{name:`Buka pembahasan materi ${o.code}`,exact:true}).click();
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('heading',{name:lesson.title,exact:true})).toBeVisible();
  await expect(panel.locator('blockquote')).toHaveText(lesson.example);
  await expect(panel.locator('.lesson-translation')).toContainText(lesson.translation);
  await expect(panel.locator('dt')).toHaveCount(4);
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0');
  await page.getByRole('button',{name:`Tutup pembahasan materi ${o.code}`,exact:true}).click();
  await expect(panel).toBeHidden();
 }
});
