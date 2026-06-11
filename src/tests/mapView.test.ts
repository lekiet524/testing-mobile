// import { remote } from "webdriverio";
// import {expect} from 'chai';
// import { after, before, describe, it } from "node:test";
// import { MapPage } from "../pages/MapPage";

// let driver: WebdriverIO.Browser;

// describe('Flow test of check in', () => {

//     before(async () => {
//         console.log('Initializing Appium Driver...');
//         const capabilities = {
//             platformName: 'Android',
//             "appium:options": {
//                 'automationName': 'UiAutomator2',
//                 'udid': 'RFCT20EL0SF',
//                 'deviceName': 'SamSungS22', 
//                 'appPackage': 'com.knowmadics.threesixtyplus',
//                 'appActivity': 'com.knowmadics.app.threesixtycollect.CollectHomeActivity',
//                 'appWaitActivity': '*',
//                 'noReset': true,
//                 'newCommandTimeout': 120,
//                 'forceAppLaunch': true, // Ép Appium khởi chạy lại app từ đầu nếu app đang chạy ngầm
//             }
//         }
//         driver = await remote({path: '/', port: 4723, capabilities});
//         console.log('Session successfully initiated');
//     });

//     after(async () => {
//         console.log('Session closing');
//         await driver.deleteSession();
//     });

//     it('Case 2: Check in success', async () => {
//         console.log('START CASE 2')
//         const mapPage = new MapPage(driver);

//         console.log('Verify MapView')
//         expect(await mapPage.isMapViewDisplayed()).to.be.true;

//         await mapPage.clickCheckin();
//         await mapPage.enterCheckinName('Le Tuan Kiet');
//         await mapPage.clickSubmitCheckin();
//         expect(await mapPage.textCheckinSuccessDisplay()).to.be.true;
//         console.log('TEST PASS');
//     });

//     it('Case 3: Empty message', async () => {
//         console.log('START CASE 3')
//             const mapPage = new MapPage(driver);

//             console.log('Verify MapView')
//             expect(await mapPage.isMapViewDisplayed()).to.be.true;

//             await mapPage.clickCheckin();
//             await mapPage.enterCheckinName('');
//             const isClickable = await mapPage.isSubmitBtnClickable();
//             expect(isClickable).to.be.false;

//             console.log('TEST PASS:');
    
//     });

// })