import { test, expect } from '@playwright/test';
test('public catalogue remains accessible when its backend is unreachable', async ({page}) => {
 await page.route('**/rest/v1/ccl_catalog*', route=>route.abort('failed'));
 await page.goto('/');
 await page.getByRole('button',{name:'Courses',exact:true}).first().click();
 await expect(page.getByText('Published catalogue temporarily unavailable')).toBeVisible();
 await expect(page.getByRole('heading',{name:'Which AI and When? LLM 101'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Try again',exact:true})).toBeVisible();
});


test('CCL courses are grouped in five labs with no empty legacy tracks', async ({page}) => {
 await page.goto('/');
 await page.getByRole('button',{name:'Labs',exact:true}).first().click();
 for(const name of ['AI Foundations Lab','Video Lab','Web & Build Lab','Automation Lab','Business Lab']) await expect(page.getByRole('region',{name,exact:true})).toBeVisible();
 await expect(page.getByRole('region',{name:'Design Lab',exact:true})).toHaveCount(0);
 await expect(page.getByRole('region',{name:'Automation Lab',exact:true}).getByRole('heading',{name:'WhatsApp Automation with Tasker'})).toBeVisible();
 await expect(page.getByRole('region',{name:'Business Lab',exact:true}).getByRole('heading',{name:'CAC Company Registration with AI (RC / Ltd)'})).toBeVisible();
});


test('course directory uses CCL branding without partner labels', async ({page}) => {
 await page.goto('/');
 await page.getByRole('button',{name:'Labs',exact:true}).first().click();
 await expect(page.getByRole('heading',{name:'Which AI and When? LLM 101'})).toBeVisible();
 await expect(page.getByText(/AI Village|planned partner|partner catalogue/i)).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Ask about enrolment'})).toHaveCount(10);
});
