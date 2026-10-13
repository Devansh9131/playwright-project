import {test} from '../../fixtures/common-fixture.ts'
import { expect } from '@playwright/test';


test('Global setup for Auto Login', async({page,loginPage,commonUtils,dashboardPage})=>{
    const decryptedUserName = commonUtils.decryptedData(process.env.USER_NAME!);
    const decryptedPassword = commonUtils.decryptedData(process.env.PASSWORD!);
    await loginPage.gotoOrangeHrm();
    await loginPage.loginOrangeHrm(decryptedUserName, decryptedPassword);
    await page.waitForURL(`${process.env.BASE_URL}/web/index.php/dashboard/index`);
    await expect(dashboardPage.dashboardTitleText).toHaveText('Dashboard');
    await page.context().storageState({
        path: './playwright/.auth/auth.json'
    })
})