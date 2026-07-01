import { createWorker } from 'tesseract.js';
import * as fs from 'fs';
import * as path from 'path';


export class WebAppPage {
    private driver :  WebdriverIO.Browser;

    //Web
    private get menuButton() { return this.driver.$('android=new UiSelector().description("Menu")')};
    private get managePage() { return this.driver.$('android=new UiSelector().text("Manage")')};
    private get devicesPage() {return this.driver.$('android=new UiSelector().description("Devices")')};
    private get searchInput() {return this.driver.$('android=new UiSelector().resourceIdMatches(".*mat-input-.*")')};
    private selectDeviceByName(name:string) {return this.driver.$(`//android.view.View[@text="${name}"]`)};
    private get commandTab() {return this.driver.$('android=new UiSelector().text("Command")')};
    private get searchCommandInput() {return this.driver.$('android=new UiSelector().resourceIdMatches(".*mat-input-.*")')};
    private commandName(name:string) {return this.driver.$(`android=new UiSelector().className("android.widget.TextView").text("${name}")`)};
    private get selectTimeframe() {return this.driver.$('android=new UiSelector().className("android.view.View").textContains("Timeframe")')};
    private timeframeName(name:string) {return this.driver.$(`android=new UiSelector().className("android.widget.TextView").textContains("${name}")`)};
    private get sendBtn() {return this.driver.$('android=new UiSelector().text("Send")')};
    private parentElement(command: string) {
        return this.driver.$(`(//android.widget.TextView[contains(@text, "${command}")])[1]/parent::android.view.View`)
    }
    private get fileElements() {
        return this.driver.$$('//android.widget.LinearLayout[contains(@resource-id, "com.google.android.documentsui:id/item_root")]//android.widget.TextView[contains(@text, ".zip")]');
    }

    private get fileElementWeb() { return this.driver.$('//android.view.View[contains(@text, ".zip")]')}
    private get swipeRightBtn() {return this.driver.$('android=new UiSelector().className("android.widget.TextView").instance(2)')};
    private get logTab() {return this.driver.$('android=new UiSelector().text("Log")')};
    private serverRequestLog(command:string) {return this.driver.$(`android=new UiSelector().textContains("Server - ${command}")`)};
    private messageLog(caseMessage:string) {return this.driver.$(`android=new UiSelector().textContains("Message picked up from Push Notification: ${caseMessage}")`)}
    private userRequest(request:string) {return this.driver.$(`android=new UiSelector().textContains("Requested: ${request} ")`)};
    private get takePhotoQuickAction() {return this.driver.$('android=new UiSelector().text("Take Photo")')};
    private get videoQuickAction() {return this.driver.$('android=new UiSelector().text("Video")')};
    private get audioQuickAction() {return this.driver.$('android=new UiSelector().text("Audio")')};
    private snackbarStart(commandName: string) {return this.driver.$(`android=new UiSelector().text("${commandName} has been started.")`)};
    private snackbarStop(commandName: string) {return this.driver.$(`android=new UiSelector().text("${commandName} has been stopped.")`)};
    private get fileTabWeb() {return this.driver.$('android=new UiSelector().text("Files")')};

    private get projectPage() { return this.driver.$('android=new UiSelector().text("Projects")')};
    private get searchProjectInput() {return this.driver.$('android=new UiSelector().className("android.widget.EditText")')};
    private projectByName(name: string) { return this.driver.$(`//android.view.View[@text="${name}"]`)};
    private get detailPage() {return this.driver.$('android=new UiSelector().description("Details")')};
    private get fieldOfficeWeb() {return this.driver.$('//android.view.View[@text="Field Office"]/following::android.widget.EditText[1]')};
    private get projectNumberWeb() {return this.driver.$('//android.view.View[@text="Project 123 Number"]/following::android.widget.EditText[1]')};
    private get uploaded() {return this.driver.$('android=new UiSelector().textContains("Uploaded")')}
    private get firstPageFileTab() {return this.driver.$('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("First page"))')}
    private get projectFileTab() {return this.driver.$('android=new UiSelector().description("Files")')}
    private get backToHomeBtn() {return this.driver.$('android=new UiSelector().description("Back to Home")')}
    private get searchFile() {return this.driver.$('android=new UiSelector().resourceIdMatches(".*mat-input-.*")')}
    //App
    private get collectsNavigationBar() {return this.driver.$('android=new UiSelector().description("Collects")')};
    private get collectFAB() {return this.driver.$('android=new UiSelector().resourceId("com.knowmadics.threesixtyplus:id/fab_collect")')};
    private get moreNavigateBar() {return this.driver.$('android=new UiSelector().text("More")')};
    private get settingsBtn() {return this.driver.$('android=new UiSelector().text("Settings")')};
    private get collectsLocation() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/text_view_settings_collects_location')};
    private get checkMark() {return this.driver.$('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().resourceId("com.knowmadics.threesixtyplus:id/image_view_checkmark"));')};

    private get mainStorageBtn() {return this.driver.$('android=new UiSelector().resourceId("com.cxinventor.file.explorer:id/icon").instance(0)')}
    private get folderAndroid() {return this.driver.$('android=new UiSelector().text("Android")')};
    private get folderData() {return this.driver.$('android=new UiSelector().text("data")')};
    private get moreOptionsBtn() {return this.driver.$('android=new UiSelector().description("More options")')};
    private get searchBtn() {return this.driver.$('android=new UiSelector().text("Search")')};
    private get searchFolderInput() {return this.driver.$('id:com.cxinventor.file.explorer:id/edit')};
    private get appKnowmadics() {return this.driver.$('android=new UiSelector().text("com.knowmadics.threesixtyplus")')};
    private get btnNavigateToFileManager() {return this.driver.$('id:com.cxinventor.file.explorer:id/clickable_message')};
    private get filesFolder() {return this.driver.$('android=new UiSelector().resourceId("android:id/title")')};
    private get mediaFolder() {return this.driver.$('android=new UiSelector().resourceId("android:id/title")')};
    private get templogsFolder() {return this.driver.$('android=new UiSelector().text("Templogs")')};
    private get cFolder() {return this.driver.$('android=new UiSelector().text("c")')};
    private get sortBy() {return this.driver.$('android=new UiSelector().text("Sort by...")')};
    private get sortByNewestFirst() {return this.driver.$('android=new UiSelector().text("Modified (newest first)")')};
    private get xpathSelector() {return this.driver.$('//android.view.ViewGroup[android.widget.ImageView[@resource-id="com.knowmadics.threesixtyplus:id/image_view_checkmark"]]//*[@resource-id="com.knowmadics.threesixtyplus:id/text_view_title"]')}



    //Get Command options
    private async getCommandOptionWithScroll(optionText: string) {
        const targetElement = await this.driver.$(`android=new UiSelector().className("android.view.View").text("${optionText}")`);
    
        let isFound = await targetElement.isDisplayed();
        let maxTries = 6; 

        while (!isFound && maxTries > 0) {
            // Lấy tọa độ vùng chứa
            const dropdown = await this.driver.$('android= new UiSelector().resourceIdMatches(".*mat-autocomplete-.*")');
            const location = await dropdown.getLocation();
            const size = await dropdown.getSize();

            // Tính toán điểm vuốt
            const startX = location.x + (size.width / 2);
            const startY = location.y + (size.height * 0.95); 
            const endY = location.y + (size.height * 0.01);   

            await this.driver.performActions([
                {
                    type: 'pointer',
                    id: 'finger1',
                    parameters: { pointerType: 'touch' },
                    actions: [
                        { type: 'pointerMove', duration: 0, x: startX, y: startY },
                        { type: 'pointerDown', button: 0 },                        
                        { type: 'pause', duration: 150 },                           
                        { type: 'pointerMove', duration: 400, x: startX, y: endY }, 
                        { type: 'pointerUp', button: 0 }                            
                    ]
                }
            ]);

            await this.driver.releaseActions();
        
            await this.driver.pause(800);
            // Kiểm tra lại xem phần tử đã xuất hiện chưa
            isFound = await targetElement.isDisplayed();
            maxTries--;
        }

        return targetElement;
    }

    constructor (driver: WebdriverIO.Browser) {
        this.driver = driver;
    }

    async openChromeAndNavigate(url: string) {
        await this.driver.url(url);
        await this.driver.pause(5000);
    }

    async swipeUp() {
        const size = await this.driver.getWindowSize();
        const startX = size.width / 2;
        const startY = size.height * 0.8; // Điểm chạm nhấn xuống (gần cạnh dưới)
        const endY = size.height * 0.2;   // Điểm nhấc tay lên (gần cạnh trên)

        await this.driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: startX, y: startY },
                { type: 'pointerDown', button: 0 },
                { type: 'pointerMove', duration: 1000, x: startX, y: endY },
                { type: 'pointerUp', button: 0 }
            ]
        }]);
        await this.driver.pause(1000); 
    }
    async selectDevice(deviceName: string) {
        await this.menuButton.waitForDisplayed({timeout: 4000})
        await this.menuButton.click();
        await this.driver.pause(3000);
        await this.managePage.click();
        await this.devicesPage.click();
        await this.driver.pause(3000);
        await this.searchInput.waitForDisplayed({timeout:10000})
        await this.searchInput.clearValue();
        await this.searchInput.click();
        await this.searchInput.setValue(deviceName);
        await this.driver.pause(1000);
        await this.driver.pressKeyCode(4);
        await this.swipeUp();
        const device =  await this.selectDeviceByName(deviceName);
        await device.waitForDisplayed({timeout:30000});
        await device.click();
        await this.driver.pause(2000);

    }

    async navigateAndSendCommand(command: string, time: string) {
        await this.commandTab.click();
        await this.searchCommandInput.waitForDisplayed({timeout:30000})
        await this.searchCommandInput.click();
        await this.searchCommandInput.setValue(command);
        const selectCommand = await this.commandName(command);
        await selectCommand.click();
        await this.selectTimeframe.click();
        const timeframe = await this.timeframeName(time);
        await timeframe.click();
        await this.driver.pause(1000);
        await this.driver.pressKeyCode(4);
        await this.sendBtn.click();
        await this.driver.pause(2000);
    }

    async verifyMultipleOptionsAreDisable(optionList: string[]) {
        await this.searchCommandInput.click();
        await this.driver.pause(800);
        await this.driver.pressKeyCode(4);
        for(const optionText of optionList) {
            const dropdownMenu = await this.driver.$('android= new UiSelector().resourceIdMatches(".*mat-autocomplete-.*")');
           
            const targetOption = await this.getCommandOptionWithScroll(optionText)

            const isDisplayed = await targetOption.isDisplayed();
            if (!isDisplayed) {
                throw new Error(`The "${optionText}" button is not found in the dropdown menu!`);
            }

            await targetOption.click();
            await this.driver.pause(1000);
            const isMenuStillOpen = await dropdownMenu.isDisplayed();
            if(isMenuStillOpen === true) {
                console.log("Clicking but the menu doesn't close: Disable");
            }
            else {
                console.log("Clicking but the menu close: Enable");
            }
            await this.driver.pause(2000);
        }
    };

    async swipeHorizontalOnTable(expectCommand: string, direction: 'left' | 'right' = 'left') {
        const element = await this.driver.$(`android=new UiSelector().textContains("${expectCommand}")`);

        const location = await element.getLocation();
        const size = await element.getSize();

        const yCenter = Math.round(location.y + (size.height / 2));

        const windowSize = await this.driver.getWindowSize();
        const screenWidth = windowSize.width;
        let startX: number;
        let endX: number;

        if (direction === 'left') {
            startX = Math.round(screenWidth * 0.9);
            endX = Math.round(screenWidth * 0.1);
        } else {
            startX = Math.round(screenWidth * 0.1);
            endX = Math.round(screenWidth * 0.9);
        }

        await this.driver.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: startX, y: yCenter }, 
                    { type: 'pointerDown', button: 0 },                          
                    { type: 'pointerMove', duration: 600, x: endX, y: yCenter }, 
                    { type: 'pointerUp', button: 0 }                             
                ]
            }
        ]);
        await this.driver.pause(1000);
    }

    //Verify log command
    async getCommandLogData(expectCommand: string) {
        const element = this.parentElement(expectCommand);
        await element.waitForDisplayed({timeout:30000});
        const allChildren = await element.$$('.//*');
        const timeText =(await (allChildren[1])?.getText())?.trim() || "";
        const statusText = (await (allChildren[2])?.getText())?.trim() || "";
        const commandText = (await (allChildren[3])?.getText())?.trim() || "";
        
        await this.swipeHorizontalOnTable(expectCommand,'left');
        
        let isIdVisible = false;
        const allChildrenAfterSwipe = await allChildren;
        const totalChildren = await allChildrenAfterSwipe.length;
        if (totalChildren> 3) {
            const lastChild = allChildrenAfterSwipe[totalChildren - 1];
    
            if (lastChild) {
                isIdVisible = await lastChild.isDisplayed();
            }
        }
        return {
            time: timeText,
            status: statusText,
            command: commandText,
            id: isIdVisible
        };
    }

    async verifyShowLog(commandLog: string, commandQ: string, caseName: string) {
        await this.swipeRightBtn.click();
        await this.driver.pause(2000);
        await this.logTab.click();

        const logRequestSever = await this.serverRequestLog(commandLog);
        await logRequestSever.waitForDisplayed({timeout:30000});
        const fullText = await logRequestSever.getText();
        const idMatch = fullText.match(/Request ID (\d+)/);
        let extractedId = "";

        if (idMatch && idMatch[1]) {
            extractedId = idMatch[1]; // Lấy giá trị nằm trong nhóm ngoặc đơn (\d+)
        }
        await this.messageLog(caseName);
        await this.userRequest(caseName);
        await this.commandTab.click();
        await this.driver.pause(5000);

        await this.swipeHorizontalOnTable(commandQ,'left');
        const element = await this.parentElement(commandQ);
        const allChildrenAfterSwipe = await element.$$('.//*'); 

        let isIdVisible = '';
        const totalChildren = await allChildrenAfterSwipe.length;
        if (totalChildren >= 2) {
            const idChild = allChildrenAfterSwipe[2]; 

            if (idChild) {
                isIdVisible = (await idChild.getText())?.trim() || "";
            }
        }
        return {
            extractedId: extractedId,
            isIdVisible: isIdVisible
        };
    }

    async clickCollectFAB() {
        await this.driver.startActivity(
            'com.knowmadics.threesixtyplus', 
            'com.knowmadics.app.threesixtycollect.CollectHomeActivity'
        );
        await this.driver.pause(2000);
        const collects = await this.collectsNavigationBar;
        await collects.waitForDisplayed({timeout: 3000});
        await collects.click();
        const fabButton = await this.collectFAB;
        await fabButton.click();
        await this.driver.pause(1000); 
        
    }
    async verifyTextByOCR(): Promise<string> {
        console.log("[*] Bắt đầu chụp màn hình để quét chữ bằng OCR...");
        
        // Chụp màn hình điện thoại
        const screenshot = await this.driver.takeScreenshot();
        const imageBuffer = Buffer.from(screenshot, 'base64');
        const screenshotPath = './screenshot_ocr.png';
    
        // Lưu tạm file ảnh 
        fs.writeFileSync(screenshotPath, imageBuffer);

        // Khởi chạy thư viện đọc file vừa lưu
        const worker = await createWorker('eng');
        const { data: { text } } = await worker.recognize(screenshotPath);
        await worker.terminate();

        // Xóa file ảnh tạm sau khi dùng xong
        fs.unlinkSync(screenshotPath);
        console.log('[PASS]: Found Project:', text)
        return text;
    }
    async getTimeByOCR(): Promise<string> {
        const fullText = await this.verifyTextByOCR();
        //Tìm chuỗi có dạng số 
        const timeRegex = /\d{2}:\d{2}:\d{2}/;
        const match = fullText.match(timeRegex);
        return match ? match[0] : "";
    }
    async  isImagePresentOnScreen(baselineImagePath: string): Promise<boolean> {
        const imageName = baselineImagePath.split('/').pop();
        try {
            if (!fs.existsSync(baselineImagePath)) {
                console.error(`[FALSE] [${imageName}] file does not exist at this path: ${baselineImagePath}`);
                return false;
            }
            const baselineBase64 = fs.readFileSync(baselineImagePath, { encoding: 'base64' }).replace(/\r?\n|\r/g, "");
            
            await this.driver.updateSettings({ 
                imageMatchThreshold: 0.65, 
                fixImageFindScreenshotDimins: true
            });
            
            const elementResponse = await this.driver.findElement('-image', baselineBase64) as any;
            
            if (elementResponse) {
                const elementId = elementResponse['element-6066-11e4-a52e-4f735466cecf'] || elementResponse.ELEMENT;
                if (elementId) { 
                    console.log(`[TRUE] [${imageName}] Image found successfully on screen.`);
                    return true;
                }
            }
            console.log(`[FALSE] [${imageName}] Appium could not find a matching image.`);
            return false;
        } catch (error: any) {
            console.log(`[FALSE] [${imageName}] kicked into a block catch. Error details: ${error.message}`);
            return false;
        }
    }

    async sendCommandStop(stop: string) {
        await this.driver.startActivity('com.android.chrome','com.google.android.apps.chrome.Main');
        await this.driver.pause(2000);
        await this.searchCommandInput.click();
        await this.driver.keys(stop);
        const selectCommand = await this.commandName(stop);
        await selectCommand.click();
        await this.sendBtn.click();
    }

    async getQuickActionStatus() {
        const takePhoto = await this.takePhotoQuickAction;
        const video = await this.videoQuickAction;
        const audio = await this.audioQuickAction;
        
        return {
            isTakePhotoEnable: await takePhoto.isEnabled(),
            isVideoEnable: await video.isEnabled(),
            isAudioEnable: await audio.isEnabled(),
        }
    }

    async clickAtCoordinates(){
        await this.driver.performActions([{
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: 1000, y: 147 },
                { type: 'pointerDown', button: 0 },
                { type: 'pointerMove', duration: 100, x: 1000, y: 147 },
                { type: 'pointerUp', button: 0 }
            ]
        }]);
        await this.driver.pause(1000);
    }

    async isSnackbarIsDisplayed(commandName:string, action: 'start' |'stop'): Promise<boolean> {
        const snackbarElement = action === 'start' ? this.snackbarStart(commandName) : this.snackbarStop(commandName);
        try {
            await snackbarElement.waitForDisplayed({ timeout: 30000 });
            await this.driver.pause(2000);
            return await snackbarElement.isDisplayed();
        } catch (error) {
            console.log(`[!] No snackbar displayed for the action ${action}.`);
            console.log(error)
            return false;
        }
       
    }

    
    getFileNameRegex(fieldOffice: string, projNum: string): RegExp {
        return new RegExp(`^${fieldOffice}_${projNum}_${projNum}-BR_\\d{4}_\\d{2}_\\d{2}T\\d{2}_\\d{2}_\\d{2}\\.zip$`);
    }
    
    async verifyLastUploadFile(fieldOffice: string, projNum: string) {
        const fileElement = await this.fileElementWeb;
        await fileElement.waitForDisplayed({timeout:30000});
        const fileName = await fileElement.getText();
        console.log(`[Debug] The name of the lastest file found: ${fileName}`);

        const expectedRegex = this.getFileNameRegex(fieldOffice, projNum);
        const isMatch = expectedRegex.test(fileName);

        if (isMatch) {
            console.log("[PASS] The lastest file matches the required format.");
        } else {
            console.log("[FAIL] The lastest file no matches the required format.");
        }
        return fileName;
    }

    async getNameFileFromLocalFile() {
        const elements = await this.fileElements; 

        const latestFileName = await elements[0]!.getText();
        console.log(`[Debug] The name of the lastest file found: ${latestFileName}`);

        return latestFileName;
    }

    async openLocalFile() {
        await this.driver.terminateApp('com.cxinventor.file.explorer');
        await this.driver.pause(1000);
        await this.driver.startActivity('com.cxinventor.file.explorer','com.alphainventor.filemanager.activity.MainActivity');
        await this.driver.pause(2000);
        await this.mainStorageBtn.click();
        await this.folderAndroid.click();
        await this.folderData.click();
        await this.moreOptionsBtn.click();
        await this.driver.pause(1000)
        await this.searchBtn.click();
        await this.searchFolderInput.setValue('kn');
        await this.driver.pause(1000);
        await this.driver.pressKeyCode(66);
        await this.appKnowmadics.waitForDisplayed({timeout: 3000});
        await this.appKnowmadics.click();
        await this.btnNavigateToFileManager.click();
        await this.filesFolder.click();
        await this.mediaFolder.click();
        await this.templogsFolder.click();
        await this.cFolder.click();
        await this.moreOptionsBtn.click();
        await this.sortBy.click();
        await this.sortByNewestFirst.click();



    }

    //Get projec from collect location
    async getProjectFromCollectLocation() {
        await this.driver.startActivity('com.knowmadics.threesixtyplus','com.knowmadics.app.threesixtycollect.CollectHomeActivity');
        await this.moreNavigateBar.waitForDisplayed({timeout: 30000})
        await this.moreNavigateBar.click();
        await this.settingsBtn.click();
        await this.collectsLocation.click();
        try {
            const checkmarkerSelector = await this.checkMark;
            await checkmarkerSelector.waitForDisplayed({timeout: 5000})
            const  projectElement = await this.xpathSelector;
            
            await projectElement.waitForDisplayed({ timeout: 5000 });
            
            const projectName = await projectElement.getText();
            console.log(`[Active Project] the Marker that is selecting the Project: "${projectName}"`);
            return projectName;
        } catch (error) {
            console.log("No projects with a green checkmark were found on the screen!");
            return "";
        }
    }

   
    //Lấy field và project number
    async getFieldOfficeAndProjectNumber(projectName:string) {
        await this.menuButton.waitForDisplayed({timeout: 4000})
        await this.menuButton.click();
        await this.driver.pause(2000);
        await this.projectPage.click();
        await this.searchProjectInput.waitForDisplayed({timeout:30000});
        await this.searchProjectInput.clearValue();
        await this.searchProjectInput.click();
        await this.searchProjectInput.setValue(projectName);
        const project = await this.projectByName(projectName);
        await project.waitForDisplayed({timeout:10000});
        await project.click();
        await this.menuButton.click();
        await this.detailPage.waitForDisplayed({timeout:5000});
        await this.detailPage.click();
        
        const fieldOffice = await this.fieldOfficeWeb;
        const fieldOfficeText = await fieldOffice.getText();

        const projectNumber = await this.projectNumberWeb;
        const projectNumText = await projectNumber.getText();
        return {
            fieldOffice: fieldOfficeText,
            projectNumber: projectNumText
        }
    }

    //Lấy tên file mới nhất từ device file tab
    async getNameFileFromWeb(fileName:string) {
        await this.driver.startActivity('com.android.chrome','com.google.android.apps.chrome.Main')
        await this.driver.pause(2000);
        
        await this.navigateDeviceFileTab();
        await this.searchFileisExist(fileName);
        const navtivePath = await this.fileElementWeb;

        await navtivePath.waitForDisplayed({timeout:30000});
        const file = await navtivePath.getText();
        
        return file;

    }

    async backToHome() {
        await this.menuButton.click();
        await this.driver.pause(1000);
        await this.backToHomeBtn.click();
        await this.driver.pause(3000);


    }

    //Navigate project file tab 
    async navigateProjectFilesTab() {
        await this.menuButton.click();
        await this.projectFileTab.click();
        await this.firstPageFileTab;
        await this.driver.pause(2000);

    }
    //Navigate device file tab
    async navigateDeviceFileTab() {
        for (let i = 0; i < 3; i++) {
            await this.swipeRightBtn.click();
            await this.driver.pause(500);
        }
        await this.fileTabWeb.click();
        await this.driver.pause(4000);
        await this.uploaded.waitForDisplayed({timeout:30000});
        await this.firstPageFileTab;
        await this.driver.pause(2000);
    }

    async searchFileisExist(fileName: string) {
        await this.searchFile.click();
        await this.searchFile.setValue(fileName);
        await this.driver.pause(1000);
        await this.driver.pressKeyCode(4);

    }
}