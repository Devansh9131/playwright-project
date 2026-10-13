import {test as baseTest} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.ts';
import { DashboardPage } from '../pages/DashboardPage.ts';
import { UserPage } from '../pages/UserPage.ts';
import { LeftNavigationPage } from '../pages/LeftNavigationPage.ts';
import { PimPage } from '../pages/PimPage.ts';

type pomFixtureType = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    userPage: UserPage;
    leftNavigationPage: LeftNavigationPage;
    pimPage: PimPage;
    

}
export const test =  baseTest.extend<pomFixtureType>({
    loginPage: async({page},use)=>{
        // const loginPageObj = new LoginPage(page);
        await use (new LoginPage(page));
    },
    dashboardPage: async({page},use)=>{
        await use (new DashboardPage(page));
    },
    userPage: async({page},use)=>{
        await use(new UserPage(page));
    },
    leftNavigationPage: async({page},use)=>{
        await use(new LeftNavigationPage(page));
    },
    pimPage: async({page},use)=>{
        await use( new PimPage(page));
    }
})