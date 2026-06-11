// import { after, afterEach, before, describe, it } from "node:test";
// import { remote } from "webdriverio";
// import { RegisterPage } from "../pages/RegisterPage";
// import { expect } from "chai";

// let driver : WebdriverIO.Browser;

// describe('Flow test of register', () => {

//     before(async()=> {
//         console.log('Initializing Appium Driver...')
//         const capabilities = {
//             platformName: 'Android',
//             "appium:options": {
//                 'automationName': 'UiAutomator2',
//                 'udid': 'RFCT20EL0SF',
//                 'deviceName': 'SamSungS22', 
//                 'appPackage': 'com.knowmadics.threesixtyplus',
//                 'appActivity': 'com.knowmadics.app.threesixtyprotect.registration.InviteActivity',
//                 'appWaitActivity': '*',
//                 'noReset': false, // true: giữ lại data, false: xóa app tải apk mới
//                 'autoGrantPermissions': true,
//                 'newCommandTimeout': 120,
//             }
//         }
//         driver = await remote({path:'/', port: 4723, capabilities});
//         console.log('Session successfully initiated');
//     }) 

//     after(async()=> {
//         console.log('Session closing')
//         await driver.deleteSession();
//     });
//     // afterEach(async () => {
//     //     console.log('ReLoad Session');
//     //     await driver.reloadSession();
//     //     await driver.pause(2000); 
//     // });

//     it('Case 4: Register invalid code', async() => {
//         const registerPage = new RegisterPage(driver);

//         await registerPage.enterInviteCode('QFBF579')

//         const errorMsg = await registerPage.getErrorMessage();
//         expect(errorMsg).to.include('Invalid invite code.')
//         await registerPage.clickPanel();
//         console.log('TEST PASS');
    
//     });

//     it('Case 1: Register successfully', async() => {
        
//         const registerPage = new RegisterPage(driver);

//         await registerPage.enterInviteCode('QFKF579');
//         await registerPage.clickPanel();
//         await registerPage.registerSuccess();

//         expect(await registerPage.mapViewDisplay()).to.be.true;
//         console.log('TEST PASS');
        
//     });

    
// })