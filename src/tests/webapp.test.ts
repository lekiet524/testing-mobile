import { after, before, beforeEach,afterEach, describe, it } from "mocha";
import { remote } from "webdriverio";
import { ChromePage } from "../pages/ChromePage";
import { expect } from "chai";
import * as allure from '@wdio/allure-reporter';
import { getTestData, updateExcelResult } from "../utils/excelReader";
import { execSync } from "child_process";
import { WebAppPage } from "../pages/WebAppPage";


let driver : WebdriverIO.Browser;
// let data: Record<string, any>;
// let currentActualResult = '';

describe('TEST WEBAPP FLOW', () => {
    before(async () => {
        try {
            // data = getTestData();
            // //UDID
            // let deviceUdid =process.env.TARGET_UDID ;
            // deviceUdid = deviceUdid ? deviceUdid.trim() : '';

            // console.log(`[*] The device is specified in Excel: ${deviceUdid}`);
            // if (deviceUdid && deviceUdid.includes(':')) {
            //     try {
            //         console.log(`[*] Detected running over Wi-Fi. Connecting automatically to ${deviceUdid}...`);
            //         execSync(`adb connect ${deviceUdid}`, { timeout: 10000 });
            //     } catch (adbError) {
            //         console.warn(`[!] adb connect warning: The device may have been previously connected or has an incorrect IP address.`);
            //     }
            // }

            const capabilities = {
                platformName: 'Android',
                // 'appium:udid': deviceUdid,
                "appium:options": {
                    'automationName': 'UiAutomator2',
                    // 'appPackage': 'com.android.chrome',   
                    // 'appActivity': 'com.google.android.apps.chrome.Main',
                    'chromedriverExecutable': 'D:\\chromedriver\\chromedriver-win64\\chromedriver.exe',
                    'noReset': true,
                    'dontStopAppOnReset': true,
                    'autoGrantPermissions': true,
                    'newCommandTimeout': 120
                }
            };
            
            console.log('Attempting to connect to Appium...');
            driver = await remote({ path: '/', port: 4723, capabilities });
            console.log('Session successfully initiated');
        } catch (error) {
            console.error('!!! Unable to create session driver !!!');
            console.error(error); 
            throw error; 
        }
    });
    after(async () => {
        console.log('Closing Session...');
        await driver.deleteSession();
    })

    it('AUD-REC-001', async() => {
        const webappPage = new WebAppPage(driver);

        // await allure.step('Redict to the website', async() => {
        //     await webappPage.openChromeAndNavigate('https://banana.360awareqa.com/aware/home')
        // });

        // await allure.step('Search and Select Device', async() => {
        //     await webappPage.selectDevice('CP00 S22.0.4')
        // });

        // await allure.step('Navigate Tab Command and Send Command', async() => {
        //     await webappPage.navigateAndSendCommand('Audio Start (Record Only)','Until Stopped');
        //     await webappPage.clickAtCoordinates();
        // })

        // await allure.step('Verify Snackbar After Send Command Start', async() => {
        //     try {
        //         const isSuccess = await webappPage.isSnackbarIsDisplayed('Audio (Record Only)','start')
        //         expect(isSuccess, '[FAIL] Snackbar not displayed or incorrect.').to.be.true;
        //         console.log('[PASS] Display the correct snackbar.');
        //     } catch (error) {
        //         console.log(error)
        //     }
        // })

        // await allure.step('Verify List Need to Disable',async ()=> {
        //     const listNeedToVerify = [
        //         "Audio Start (Record Only)",
        //         "Audio Start (Stream Only)",
        //         "Audio Start (Stream and Record)",
        //         "Camera - Toggle",
        //         "Photo - Collect",
        //         "Video Stop",
        //         "Video Start (Record Only)",
        //         "Video Start (Stream Only)",
        //         "Video Start (Stream and Record)",   
        //     ]
        //     await webappPage.verifyMultipleOptionsAreDisable(listNeedToVerify);
        // })

        // await allure.step('Verify Command Queue', async()=> {
        //     try {
        //         const logData = await webappPage.getCommandLogData('Audio Start (Record Only)');
        
        //         const timePattern = /^(0?[1-9]|1[0-2]):[0-5][0-9]:[0-5][0-9]\s(AM|PM)$/;
       
        //         expect(timePattern.test(logData.time), `[FAIL] wrong time format! Actual: "${logData.time}"`).to.be.true;
        //         expect(logData.status, `[FAIL] wrong status! Actual: "${logData.status}"`).to.equal('Processed');
        //         expect(logData.command, `[FAIL] does not contains command name! Actual: "${logData.command}"`).to.include('Audio Start (Record Only)');
        //         expect(logData.id, `[FAIL] does not contains id! Actual: "${logData.id}"`).to.be.true;
        //         console.log('[PASS] The entire block log is displayed correctly!');
        //     } catch (error) {
        //         console.log(error)
                
        //     }
            
        // })

        // await allure.step('Compare ID between Log and CommandQ', async()=> {
        //     try {
        //         const result = await webappPage.verifyShowLog('Start Audio (Record Only)','Audio Start (Record Only)', 'StartAudioCase');
        //         expect(result.isIdVisible, `Error The ID displayed on the app (${result.isIdVisible}) is different from the server (${result.extractedId})`)
        //         .to.equal(result.extractedId);
        //         console.log('[PASS] ID displayed matches the Request ID from log!');
        //     } catch (error) {
        //         console.log(error)
        //     }
            
        // });

        // await allure.step('Verify QuickAction', async()=> { 
        //     try {
        //         const snapbar = await webappPage.getQuickActionStatus();
        //         const isAudioIconChangesRed = await webappPage.isImagePresentOnScreen('./baseline_images/audio_snapbar.png');

        //         expect(isAudioIconChangesRed,'[FAIL] No matching image found').to.be.true;
        //         expect(snapbar.isTakePhotoEnable, "[FAIL]: Take Photo is not Disable!").to.be.false;
        //         expect(snapbar.isVideoEnable, "[FAIL]: Video is not Disable!").to.be.false;
        //         expect(snapbar.isAudioEnable, "[FAIL]: Audio must be Enable!").to.be.true;
        //         console.log('[PASS] Snapbar verification successful');
        //     } catch (error) {
        //         console.log(error)
        //     }
        // })
        
        // await allure.step('Click Collect FAB', async ()=> {
        //     await webappPage.clickCollectFAB();
        // })
        
        // await allure.step(' Verify Collect Detail screen', async()=> {
        //     const screenText = await webappPage.verifyTextByOCR();
        //     // Lấy thời gian lần 1
        //     const timeStart = await webappPage.getTimeByOCR();
        //     expect(timeStart, "No clock displaying").to.not.be.empty;
        //     console.log(`[Log] initial time: ${timeStart}`);
        //     await driver.pause(2000);

        //     // Lấy thời gian lần 2
        //     const timeAfter = await webappPage.getTimeByOCR();
        //     console.log(`[Log] next time: ${timeAfter}`);
        //     const hasProject = screenText.includes("Mobile");

            
        //     const isBtnStopVisible = await webappPage.isImagePresentOnScreen('./baseline_images/btn_stop.png');
        //     expect(isBtnStopVisible).to.be.true;
        //     const isAudioVisible = await webappPage.isImagePresentOnScreen('./baseline_images/audio.png');
        //     expect(isAudioVisible).to.be.true;
        //     const isIconXVisible = await webappPage.isImagePresentOnScreen('./baseline_images/icon_x.png')
        //     expect(isIconXVisible).to.be.true;
        //     const isMicroVisible = await webappPage.isImagePresentOnScreen('./baseline_images/icon_audio.png');
        //     expect(isMicroVisible).to.be.true;

        //     if (hasProject) console.log('[Log] Found the Project');
            
        //     expect(timeStart).to.not.equal(timeAfter, "[FAIL]: The clock is frozen and not counting!");
        //     console.log("[PASS]: The clock is working correctly");
        // });

        await allure.step('Send Command Stop', async() => {
            await webappPage.sendCommandStop('Audio Stop');
        })

        await allure.step('Verify Snackbar and After Send Command Stop', async() => {
            try {
                const isSuccess = await webappPage.isSnackbarIsDisplayed('Audio','stop')
                expect(isSuccess, '[FAIL] Snackbar not displayed or incorrect.').to.be.true;
                console.log('[PASS] Display the correct snackbar.');
            } catch (error) {
                console.log(error)
            }
        });
        
        await allure.step('Verify Audio And Video Stop', async()=> {
            const listStopNeedToVerify = [
                "Audio Stop",
                "Video Stop",
            ];
            await webappPage.verifyMultipleOptionsAreDisable(listStopNeedToVerify);
        })

        await allure.step('Verify Command Queue After Send Command Stop', async()=> {
            try {
                const logData = await webappPage.getCommandLogData('Audio Stop');        
                const timePattern = /^(0?[1-9]|1[0-2]):[0-5][0-9]:[0-5][0-9]\s(AM|PM)$/;

                expect(timePattern.test(logData.time), `[FAIL] wrong time format! Actual: "${logData.time}"`).to.be.true;
                expect(logData.status, `[FAIL] wrong status! Actual: "${logData.status}"`).to.equal('Processed');
                expect(logData.command, `[FAIL] does not contains command name! Actual: "${logData.command}"`).to.include('Audio Stop');
                expect(logData.id, `[FAIL] does not contains id! Actual: "${logData.id}"`).to.be.true;
                console.log('[PASS] The entire block log is displayed correctly!');
            } catch (error) {
                console.log(error)
                
            }
        })

        await allure.step('Compare ID between Log and CommandQ After Send Command Stop', async()=> {
            try {
                const result = await webappPage.verifyShowLog('Stop Audio','Audio Stop', 'StopAudio');
                expect(result.isIdVisible, `[FAIL]: ID displayed on the app (${result.isIdVisible}) is different from the server (${result.extractedId})`)
                .to.equal(result.extractedId);
                console.log('[PASS] ID displayed matches the Request ID from log!');
            } catch (error) {
                console.log(error)
            }    
        });

        await allure.step('Verify QuickAction After Send Command Stop', async() => {
            try {
                const snapbar = await webappPage.getQuickActionStatus();
                const isAudioIconChangesDefault = await webappPage.isImagePresentOnScreen('./baseline_images/snapbar_afterStop.png');

                expect(isAudioIconChangesDefault,'[FAIL] No matching image found').to.be.true;
                expect(snapbar.isTakePhotoEnable, "[FAIL]: Take Photo must be Enable!").to.be.true;
                expect(snapbar.isVideoEnable, "[FAIL]: Video must be Enable!").to.be.true;
                expect(snapbar.isAudioEnable, "[FAIL]: Audio must be Enable!").to.be.true;
                console.log('[PASS] Snapbar verification successful');
            } catch (error) {
                console.log(error)
            }
        });

        await allure.step('Click Collect FAB', async ()=> {
            await webappPage.clickCollectFAB();
        })

        await allure.step('Verify Collect Detail screen', async () => {
            try {
                const screenText = await webappPage.verifyTextByOCR();
                const hasProject = screenText.includes("Mobile");
                expect(hasProject, 'Project not found').to.be.true;
                
                const isRecordVisible = await webappPage.isImagePresentOnScreen('./baseline_images/record_default.png');
                expect(isRecordVisible,'[FAIL]: Recond is not displaying correctly.').to.be.true;
                const isMicroVisible = await webappPage.isImagePresentOnScreen('./baseline_images/iconAudio_default.png');
                expect(isMicroVisible,'[FAIL]: Icon Audio is not displaying correctly.').to.be.true;
                const isBtnStopVisible = await webappPage.isImagePresentOnScreen('./baseline_images/btnStop_default.png');
                expect(isBtnStopVisible, '[FAIL]: The Stop button no returned to default.').to.be.true;
                const isAudioVisible = await webappPage.isImagePresentOnScreen('./baseline_images/audio_mode.png');
                expect(isAudioVisible,'[FAIL]: Audio is not displaying correctly.').to.be.true;
                const isIconXVisible = await webappPage.isImagePresentOnScreen('./baseline_images/icon_x.png')
                expect(isIconXVisible).to.be.true;
            } catch (error) {
                console.log(error)
            }

        });


        await allure.step('Verify After Stop Auto Upload file ZIP', async ()=> {
            try {
                const projectFromApp = await webappPage.getProjectFromCollectLocation();
                await webappPage.openLocalFile();
                const fileFromLocal = await webappPage.getNameFileFromLocalFile();
                //Tìm file trong local có upload lên web hay không
                const fileFromDeviceFile = await webappPage.getNameFileFromWeb(fileFromLocal);

                //Verify local matches with device file tab
                expect(fileFromDeviceFile,`local file là ${fileFromLocal} và device file tab là ${fileFromDeviceFile}` ).to.equal(fileFromLocal);

                // Verify device file matches format
                const result = await webappPage.getFieldOfficeAndProjectNumber(projectFromApp);
                await webappPage.backToHome();
                await webappPage.selectDevice('CP00 S22.0.4');
                await webappPage.navigateDeviceFileTab();
                //search file web để verify đúng format không
                await webappPage.searchFileisExist(fileFromDeviceFile);
                await webappPage.verifyLastUploadFile(result.fieldOffice,result.projectNumber);
            } catch (error) {
                console.log(error)
            }
        });
    })

})