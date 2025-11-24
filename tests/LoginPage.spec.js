import { test, expect } from '@playwright/test';

test('LoginPage', async ({ page }) => {
  await page.goto('https://app.playonereal.com/agent-signup');
  await page.fill(["mantine-k3bzco62s",'Rohit']);
  await page.fill(["mantine-9pvl4ig0c",'Ranjan']);
  await page.fill(["mantine-9hc4dgplt",'RRGupta']);
  await page.fill(["mantine-7oxbr9a75",'rohit.ranjan118@gmail.com']);
  await page.fill(["mantine-o42sugp1l",'abc@7890']);
  await page.click("mantine-ga0ql0mfg");
  await page.click("mantine-qltsvfju2");
  await page.click("//*[text()='Create Account']");
  await page.close();
 

});