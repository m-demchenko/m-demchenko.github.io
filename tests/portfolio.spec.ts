import { test, expect } from '@playwright/test';
const sections = ['about','expertise','experience','projects','workflow','education','contact'];
test('page identity and runtime errors', async ({page}) => {
  const errors: string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  expect((await page.goto('/'))?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(/Maksym Demchenko.*QA Engineering Portfolio/);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Maksym Demchenko.');
  expect(errors).toEqual([]);
});
test('main navigation', async ({page}) => {
  await page.goto('/');
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  for(const id of sections){
    await nav.locator(`a[href="#${id}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
});
test('anchor targets and unique IDs', async ({page})=>{
  await page.goto('/');
  const missing=await page.locator('a[href^="#"]').evaluateAll(links=>links.map(l=>l.getAttribute('href')!.slice(1)).filter(id=>!document.getElementById(id)));
  expect(missing).toEqual([]);
  const ids=await page.locator('[id]').evaluateAll(nodes=>nodes.map(n=>n.id));
  expect(new Set(ids).size).toBe(ids.length);
});
test('CV download',async({page,request})=>{
  await page.goto('/');
  const link=page.getByRole('link',{name:'Download CV ↓',exact:true}).first();
  const response=await request.get((await link.getAttribute('href'))!);
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0,5).toString()).toBe('%PDF-');
  const pending=page.waitForEvent('download');
  await link.click();
  expect((await pending).suggestedFilename()).toBe('Maksym_Demchenko_QA_Resume.pdf');
});
test('approved project and contact destinations',async({page})=>{
  await page.goto('/');
  for(const href of ['mailto:mssdmchls@gmail.com','https://www.linkedin.com/in/maxym-demchenko/','https://github.com/m-demchenko','https://t.me/danangerrr']){
    await expect(page.locator(`#contact a[href="${href}"]`)).toBeVisible();
  }
  await expect(page.locator('#projects a[href="https://github.com/m-demchenko/Automation-Exercise"]')).toBeVisible();
  await expect(page.locator('a[href*="danang3r"]')).toHaveCount(0);
});
test('responsive layout',async({page})=>{
  await page.goto('/');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  for(const id of sections) await expect(page.locator(`#${id}`)).toBeVisible();
});
test('keyboard skip navigation',async({page})=>{
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#about$/);
});
