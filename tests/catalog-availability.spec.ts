import { test, expect } from '@playwright/test';
test('public catalogue remains accessible when its backend is unreachable', async ({page}) => {
 await page.route('**/rest/v1/ccl_catalog*', route=>route.abort('failed'));
 await page.goto('/');
 await page.getByRole('button',{name:'Courses',exact:true}).first().click();
 await expect(page.getByText('Published catalogue temporarily unavailable')).toBeVisible();
 await expect(page.getByRole('heading',{name:'Which AI and When? LLM 101'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Try again',exact:true})).toBeVisible();
});
