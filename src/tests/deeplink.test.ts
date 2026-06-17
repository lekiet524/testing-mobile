import { after, before, beforeEach,afterEach, describe, it } from "mocha";
import { remote } from "webdriverio";
import { ChromePage } from "../pages/ChromePage";
import { expect } from "chai";
import * as allure from '@wdio/allure-reporter';
import { getTestData, updateExcelResult } from "../utils/excelReader";

let driver : WebdriverIO.Browser;
let data: Record<string, any>;
let currentActualResult = '';

describe('Test flow deeplink', () => {
    const APP_MAIN_PACKAGE ='com.knowmadics.threesixtyplus';
    before(async () => {
        try {
            data = getTestData();
            console.log(">>>> DANH SÁCH CÁC TC_ID ĐANG CÓ TRONG EXCEL:", Object.keys(data));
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
            };
            
            console.log('Attempting to connect to Appium...');
            driver = await remote({ path: '/', port: 4723, capabilities });
            console.log('Session successfully initiated');
        } catch (error) {
            console.error('!!! KHÔNG THỂ KHỞI TẠO SESSION DRIVER !!!');
            console.error(error); 
            throw error; 
        }
    });

    //Remove sau mỗi case
    beforeEach(async() => {
        const isAppInstalled = await driver.isAppInstalled(APP_MAIN_PACKAGE);
        if(isAppInstalled) {
            await driver.removeApp(APP_MAIN_PACKAGE)
        }
        await driver.pause(2000);
    })

    afterEach(async function () {
        if (!this.currentTest) return;

        const tcId = this.currentTest.title; // Lấy tên TC_ID (Ví dụ: 'TC_DEEPLINK_002')
        let finalExcelMessage = '';
        if (this.currentTest && this.currentTest.state === 'failed') {
            const errorMessage = this.currentTest.err ? this.currentTest.err.message : 'Unknown Error';
            finalExcelMessage = `[FAILED] ${errorMessage}`;
            try {
                const screenshot = await driver.takeScreenshot();
                
                await allure.addAttachment(
                    `Screenshot_Failed_${this.currentTest.title}`,
                    Buffer.from(screenshot, 'base64'),           
                    'image/png'                                    
                );
                console.log(`[Allure] Đã đính kèm ảnh chụp màn hình lỗi cho: ${this.currentTest.title}`);
            } catch (allureError) {
                console.error('[Allure] Không thể chụp ảnh màn hình:', allureError);
            }
        }   else if (this.currentTest.state === 'passed') {
            // Trường hợp thành công: Lấy chính xác Title từ App đã lưu trong biến tạm
            finalExcelMessage = `[PASSED]:${currentActualResult}`;
        }

        updateExcelResult(tcId, finalExcelMessage);

        currentActualResult= '';
    });


    after(async () => {
        console.log('Closing Session...');
        await driver.deleteSession();
    })
    

    // it('TC_DEEPLINK_001', async() => {
    //     const tcData = data['TC_DEEPLINK_001'];
    //     const deeplinkPage = new ChromePage(driver);
    //     await allure.step('Redict to the website', async() => {
    //         await deeplinkPage.openChromeAndNavigate(tcData.Link);   
    //     });
    //     await allure.step('Redict to the Project Page', async() => {
    //         await deeplinkPage.navigateProject();  
    //     });
    //     await allure.step('Select Project By Name', async() => {
    //         await deeplinkPage.selectProject(tcData.Project);  
    //     });
    //     await allure.step('Press Add new Device', async() => {
    //         await deeplinkPage.addNewDevice(); 
    //     });

    //     await allure.step('Enter Name Device', async() => {
    //         await deeplinkPage.enterDeviceName(tcData.DeviceName);
    //     });

    //     await allure.step('Select App', async() => {
    //         await deeplinkPage.selectApp('Plus');
    //     });  
        
    //     await allure.step('Enter Email', async() => {
    //         await deeplinkPage.enterEmail(tcData.Email);  
    //     });

    //     await allure.step('Create device ', async() => {
    //         await deeplinkPage.createNewDevice();
    //     })

    //     await allure.step('Open invitation email ', async() => {
    //         await deeplinkPage.openMailFromNotification();
    //     })

    //     await allure.step('Click Android App link ', async() => {
    //         await deeplinkPage.handleGmailLink();
    //         await driver.pause(5000);
    //     })

    //     await allure.step('Click Install ', async() => {
    //         await deeplinkPage.handlePlayStoreRedirect('install');
    //         await driver.pause(5000);
    //     })
        
    //     await allure.step('Verify invite code and register ', async() => {
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect);
    //         currentActualResult = actualTitle;
    //     });
    // });

    // it('TC_DEEPLINK_002', async() => {
    //     const tcData = data['TC_DEEPLINK_002']
    //     const deeplinkPage = new ChromePage(driver);

    //     await allure.step('Redict to the website', async() => {
    //         await deeplinkPage.openChromeAndNavigate(tcData.Link);   
    //     });
    //     await allure.step('Redict to the Project Page', async() => {
    //         await deeplinkPage.navigateProject();  
    //     });
    //     await allure.step('Select Project By Name', async() => {
    //         await deeplinkPage.selectProject(tcData.Project);  
    //     });
    //     await allure.step('Select Device By Name and Enter Email', async() => {
    //         await deeplinkPage.selectDeviceSendInviteCode(tcData.DeviceName,tcData.Email);  
    //     });

    //     await allure.step('Open invitation email ', async() => {
    //         await deeplinkPage.openMailFromNotification();
    //     })

    //     await allure.step('Click Android App link ', async() => {
    //         await deeplinkPage.handleGmailLink();
    //         await driver.pause(5000);
    //     })

    //     await allure.step('Click Install ', async() => {
    //         await deeplinkPage.handlePlayStoreRedirect('install');
    //         await driver.pause(5000);
    //     })
        
    //     await allure.step('Verify invite code and register ', async() => {
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect)
    //         currentActualResult = actualTitle;
    //     })

    // });

    // it('TC_DEEPLINK_003:STORE',async ()=> {
    //     const tcData = data['TC_DEEPLINK_003:STORE']
    //     const deeplinkPage = new ChromePage(driver);

    //     await allure.step('Search And Install App From Store', async() => {
    //         await deeplinkPage.searchAndInstallApp('360° Plus');
    //     });
        
    //     await allure.step('Redict to the website', async() => {
    //         await deeplinkPage.openChromeAndNavigate(tcData.Link);   
    //     });

    //     await allure.step('Redict to the Project Page', async() => {
    //         await deeplinkPage.navigateProject();  
    //     });

    //     await allure.step('Select Project By Name', async() => {
    //         await deeplinkPage.selectProject(tcData.Project);  
    //     });
        
    //     await allure.step('Press Add new Device', async() => {
    //         await deeplinkPage.addNewDevice(); 
    //     });

    //     await allure.step('Enter Name Device', async() => {
    //         await deeplinkPage.enterDeviceName(tcData.DeviceName);
    //     });

    //     await allure.step('Select App', async() => {
    //         await deeplinkPage.selectApp('Plus');
    //     });  
        
    //     await allure.step('Enter Email', async() => {
    //         await deeplinkPage.enterEmail(tcData.Email);  
    //     });

    //     await allure.step('Create device ', async() => {
    //         await deeplinkPage.createNewDevice();
    //     })

    //     await allure.step('Open invitation email ', async() => {
    //         await deeplinkPage.openMailFromNotification();
    //     })

    //     await allure.step('Click Android App link ', async() => {
    //         await deeplinkPage.handleGmailLink();
    //         await driver.pause(5000);
    //     })

    //     await allure.step('Verify invite code and register ', async() => {
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect)
    //         currentActualResult = actualTitle;
    //     })
    // });
    
    // it('TC_DEEPLINK_003:Firebase',async ()=> {
    //     const tcData = data['TC_DEEPLINK_003:FIREBASE']
    //     const deeplinkPage = new ChromePage(driver);

    //     await allure.step('Search and Install App from Firebase', async() => {
    //         await deeplinkPage.searchAndInstallAppFromFirebase(tcData.VersionHigh);
    //     });

    //     await allure.step('Redict to the website', async() => {
    //         await deeplinkPage.openChromeAndNavigate(tcData.Link);   
    //     });

    //     await allure.step('Redict to the Project Page', async() => {
    //         await deeplinkPage.navigateProject();  
    //     });

    //     await allure.step('Select Project By Name', async() => {
    //         await deeplinkPage.selectProject(tcData.Project);  
    //     });
        
    //     await allure.step('Press Add new Device', async() => {
    //         await deeplinkPage.addNewDevice(); 
    //     });

    //     await allure.step('Enter Name Device', async() => {
    //         await deeplinkPage.enterDeviceName(tcData.DeviceName);
    //     });

    //     await allure.step('Select App', async() => {
    //         await deeplinkPage.selectApp('Plus');
    //     });  
        
    //     await allure.step('Enter Email', async() => {
    //         await deeplinkPage.enterEmail(tcData.Email);  
    //     });

    //     await allure.step('Create device ', async() => {
    //         await deeplinkPage.createNewDevice();
    //     })

    //     await allure.step('Open invitation email ', async() => {
    //         await deeplinkPage.openMailFromNotification();
    //     })

    //     await allure.step('Click Android App link ', async() => {
    //         await deeplinkPage.handleGmailLink();
    //         await driver.pause(5000);
    //     })

    //     await allure.step('Verify invite code and register ', async() => {
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect);
    //         currentActualResult = actualTitle;
    //     })
    // });

    // it('TC_UPGRADE_005', async() => {
    //     try {
    //     const tcData = data['TC_UPGRADE_005'];
    //     const deeplinkPage = new ChromePage(driver);
    //     await allure.step(`Search and Install App v${tcData.VersionLow} from Firebase`, async () => {
    //         await deeplinkPage.searchAndInstallAppFromFirebase(tcData.VersionLow);
    //     });

    //     await allure.step(`Enter Invite Code And Verify Code ${tcData.InviteCode}`, async () => {
    //         await deeplinkPage.enterInviteCode(tcData.InviteCode);
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect);
    //     }); 

    //     await allure.step(`Search and Update App to v${tcData.VersionHigh}`, async () => {
    //         await deeplinkPage.searchAndUpdateAppFromFirebase(tcData.VersionHigh);
    //     });

    //     await allure.step('Re-enter Invite Code and Verify', async () => {
    //         await deeplinkPage.enterInviteCode(tcData.InviteCode);
    //         const actualTitle = await deeplinkPage.getTitle();
    //         expect(actualTitle).to.include(tcData.Expect);
    //         currentActualResult = actualTitle;
    //     });
    //     } catch (error) {
    //         throw error
    //     }
    // })
})