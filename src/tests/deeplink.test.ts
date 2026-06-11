import { after, before, beforeEach, describe, it } from "mocha";
import { remote } from "webdriverio";
import { ChromePage } from "../pages/ChromePage";
import { expect } from "chai";


let driver : WebdriverIO.Browser;

describe('Test flow deeplink', () => {
    const APP_MAIN_PACKAGE ='com.knowmadics.threesixtyplus';
    before(async () => {
        const capabilities = {
            platformName: 'Android',
            "appium:options": {
                'automationName': 'UiAutomator2',
                'appPackage': 'com.android.chrome',   
                'appActivity': 'com.google.android.apps.chrome.Main',
                'chromedriverExecutable': 'D:\\chromedriver\\chromedriver-win64\\chromedriver.exe',
                'noReset': true,
                'dontStopAppOnReset': true,
                'autoGrantPermissions': true,
                'newCommandTimeout': 120,
            }
        }
        driver = await remote({path: '/', port: 4723, capabilities});
        console.log('Session successfully initiated');
    });

    //Remove sau mỗi case
    beforeEach(async() => {
        const isAppInstalled = await driver.isAppInstalled(APP_MAIN_PACKAGE);
        if(isAppInstalled) {
            await driver.removeApp(APP_MAIN_PACKAGE)
        }
        await driver.pause(2000);
    })

    after(async () => {
        console.log('Closing Session...');
        await driver.deleteSession();
    })

    // it('TC_DEEPLINK_001', async() => {
    //     const deeplinkPage = new ChromePage(driver);

    //     await deeplinkPage.openChromeAndNavigate('https://banana.360awareqa.com/aware/home');
    //     await deeplinkPage.navigateProject();

    //     await deeplinkPage.selectProject('Mobile');
    //     await deeplinkPage.addNewDevice();
    //     await deeplinkPage.enterDeviceName('CP00 SamSungS22.0.6');
    //     await deeplinkPage.selectApp('Plus');
    //     await deeplinkPage.enterEmail('appvitymobile@gmail.com');
        
    //     await deeplinkPage.createNewDevice();

    //     await deeplinkPage.openMailFromNotification();
        
    //     await deeplinkPage.handleGmailLink();

    //     await deeplinkPage.handlePlayStoreRedirect('install');

    //     const actualTitle = await deeplinkPage.getTitle();
    //     expect(actualTitle).to.include('Success');
    // });

    // it('TC_DEEPLINK_002', async() => {
    //     const deeplinkPage = new ChromePage(driver);

    //     await deeplinkPage.openChromeAndNavigate('https://banana.360awareqa.com/aware/home');
    //     await deeplinkPage.navigateProject();

    //     await deeplinkPage.selectProject('Mobile');
    //     await deeplinkPage.selectDeviceSendInviteCode('CP00 SamSungS22.0.7','appvitymobile@gmail.com');
    //     await deeplinkPage.openMailFromNotification();
        
    //     await deeplinkPage.handleGmailLink();
    //     await deeplinkPage.handlePlayStoreRedirect('install');
    //     await driver.pause(5000);

    //     const actualTitle = await deeplinkPage.getTitle();
    //     expect(actualTitle).to.include('Success')
    // });

    // it('TC_DEEPLINK_003:STORE',async ()=> {
    //     const deeplinkPage = new ChromePage(driver);

    //     await deeplinkPage.searchAndInstallApp('360° Plus')
    //     await deeplinkPage.openChromeAndNavigate('https://banana.360awareqa.com/aware/home');
    //     await deeplinkPage.navigateProject();

    //     await deeplinkPage.selectProject('Mobile');
    //     await deeplinkPage.addNewDevice();
    //     await deeplinkPage.enterDeviceName('CP00 SamSungS22.0.8');
    //     await deeplinkPage.selectApp('Plus');
    //     await deeplinkPage.enterEmail('appvitymobile@gmail.com');
    //     await deeplinkPage.createNewDevice();

    //     await deeplinkPage.openMailFromNotification();
        
    //     await deeplinkPage.handleGmailLink();
    //     await driver.pause(5000);

    //     const actualTitle = await deeplinkPage.getTitle();
    //     expect(actualTitle).to.include('Success')
    // });
    
    // it('TC_DEEPLINK_003:Firebase',async ()=> {
    //     const deeplinkPage = new ChromePage(driver);

    //     await deeplinkPage.searchAndInstallAppFromFirebase('4.7.40');
    //     await deeplinkPage.openChromeAndNavigate('https://banana.360awareqa.com/aware/home');
    //     await deeplinkPage.navigateProject();

    //     await deeplinkPage.selectProject('Mobile');
    //     await deeplinkPage.addNewDevice();
    //     await deeplinkPage.enterDeviceName('CP00 SamSungS22.0.10');
    //     await deeplinkPage.selectApp('Plus');
    //     await deeplinkPage.enterEmail('appvitymobile@gmail.com');
    //     await deeplinkPage.createNewDevice();

    //     await deeplinkPage.openMailFromNotification();
    //     await deeplinkPage.handleGmailLink();
    //     await driver.pause(5000);

    //     const actualTitle = await deeplinkPage.getTitle();
    //     expect(actualTitle).to.include('Success')
    // });

    it('TC_UPGRADE_004', async() => {
        
        const deeplinkPage = new ChromePage(driver);
   
        await deeplinkPage.searchAndInstallAppFromFirebase('4.6.213');
        await deeplinkPage.enterInviteCode('QBCE761');

        await deeplinkPage.searchAndUpdateAppFromFirebase('4.7.40');

        await deeplinkPage.enterInviteCode('QBCE761');
        const actualTitle = await deeplinkPage.getTitle();
        expect(actualTitle).to.include('Success')
        
    })
})