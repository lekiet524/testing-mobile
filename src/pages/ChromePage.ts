export class ChromePage{
    private driver: WebdriverIO.Browser;


    //Web
    private get menuButton() { return this.driver.$('android=new UiSelector().description("Menu")')};
    private get projectPage() { return this.driver.$('android=new UiSelector().text("Projects")')};
    private get devicePage() { return this.driver.$('android=new UiSelector().text("Devices")')};
    private get newDeviceBtn() { return this.driver.$('android=new UiSelector().text("New Device")')};
    private get smartphoneSelect() { return this.driver.$('android=new UiSelector().description("Smartphone")')};
    private get deviceNameInput() { return this.driver.$('android=new UiSelector().resourceId("focusInput")')};
    private get appDropDown() { return this.driver.$('android=new UiSelector().resourceId("mat-select-value-13")')};
    private get emailInputScroll() { return this.driver.$('android=new UiSelector().resourceId("mat-input-2")')};
    private get nextBtn() { return this.driver.$('android=new UiSelector().text("Next")')};
    private get saveBtn() { return this.driver.$('android=new UiSelector().text("Save")')};
    private get showFullText() {return this.driver.$('(//android.widget.TextView[@text="Show quoted text"])[last()]')};
    private get playStoreLink() {return this.driver.$('android=new UiSelector().description("Android App")')};
    private appOptionByName(app:string) { return this.driver.$(`android=new UiSelector().textContains("${app}")`)};
    private projectByName(name: string) { return this.driver.$(`android=new UiSelector().text("${name}")`)};
    private checkboxDevice(device: string) { return this.driver.$(`//android.view.View[@text="${device}"]/preceding-sibling::android.view.View[contains(@text, "Device Select")]`)};
    private get moreActions() {return this.driver.$('android=new UiSelector().text("More Actions").instance(1)')};
    private get sendInviteCode() {return this.driver.$('android=new UiSelector().description("Send New Invite Code")')};
    private get emailRecipent() {return this.driver.$('//android.widget.EditText[contains(@resource-id, "mat-input-")]')};
    private get sendButton() {return this.driver.$('android=new UiSelector().text("Send")')};
    
    

    //Locator Play Store
    private get playStoreInstallBtn() { return this.driver.$('android=new UiSelector().className("android.widget.Button").instance(1)')}
    private get playStoreOpenBtn() { return this.driver.$('android=new UiSelector().className("android.widget.Button").instance(1)')}
    private get playStoreUpdateBtn() {return this.driver.$('android=new UiSelector().className("android.widget.Button").instance(1)')}
    private get searchIconBar() {return this.driver.$('android=new UiSelector().className("android.widget.ImageView").instance(3)')}
    private get playStoreSearchBox() {return this.driver.$('android=new UiSelector().text("Search apps & games")')}
    private get playStoreSearchInput() {return this.driver.$('android=new UiSelector().className("android.widget.EditText")')}
    private get textInstallDone() {return this.driver.$('android=new UiSelector().textContains("Knowmadics Inc")')};


    //Locator App
    private get allowButton() { return this.driver.$('id:android:id/button1') };
    private get successTitle() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/alertTitle') };
    private get inviteCodeInput() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/tf_invite_code')};
    private get btnRegister() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_register') };

    //Locator Firebase
    private get searchAppFirebase() { return this.driver.$('id:dev.firebase.appdistribution:id/search_releases_bar') };
    private get downloadBtnFirebase() { return this.driver.$('id:dev.firebase.appdistribution:id/download_button') };
    private get installAppFirebase() { return this.driver.$('id:android:id/button1') };
    private get appFirebase() { return this.driver.$('android=new UiSelector().text("com.knowmadics.threesixtyplus")') };
    



    constructor (driver: WebdriverIO.Browser) {
        this.driver = driver
    }

    //Navigate URL
    async openChromeAndNavigate(url: string) {
        await this.driver.url(url);
        await this.driver.pause(8000);
    }

    async navigateProject() {
        await this.menuButton.waitForDisplayed({timeout: 4000})
        await this.menuButton.click();
        await this.driver.pause(3000);
        await this.projectPage.waitForDisplayed({timeout: 4000})
        await this.projectPage.click();
        await this.driver.pause(3000);
    }

    async selectProject(projectName: string) {
        const projectElement = await this.projectByName(projectName);
        await projectElement.waitForDisplayed({timeout: 60000});
        await projectElement.click();
    }

    async addNewDevice() {
        await this.driver.pause(3000);
        await this.menuButton.click();
        await this.devicePage.waitForDisplayed({timeout:3000});
        await this.devicePage.click();
        await this.newDeviceBtn.waitForDisplayed({timeout:5000})
        await this.newDeviceBtn.click();
        await this.smartphoneSelect.click();
    }

    async enterDeviceName(device: string) {
        const deviceName = await this.deviceNameInput;
        await deviceName.waitForDisplayed({timeout:5000});
        await deviceName.setValue(device);
    }

    async enterEmail(email: string) {
        const emailinput = await this.emailInputScroll;
        await emailinput.setValue(email);
    }

    async selectApp(app: string) {
        const dropdown = await this.appDropDown;
        await dropdown.waitForDisplayed({timeout: 3000});
        await dropdown.click();
        await this.driver.pause(3000);
        const appTarget = await this.appOptionByName(app);
        await appTarget.waitForDisplayed({ timeout: 10000});
        await appTarget.click();
    }


    async swipeUp() {
        const size = await this.driver.getWindowSize();
        const startX = size.width / 2;
        const startY = size.height * 0.8; // Điểm chạm nhấn xuống (gần cạnh dưới)
        const endY = size.height * 0.3;   // Điểm nhấc tay lên (gần cạnh trên)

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

    //Create success
    async createNewDevice() {
        await this.nextBtn.click();
        await this.saveBtn.waitForDisplayed({timeout:3000});
        await this.saveBtn.click();
        await this.driver.pause(3000);
    }

    async openMailFromNotification() {
        await this.driver.terminateApp('com.google.android.gm');
        await this.driver.startActivity('com.google.android.gm','com.google.android.gm.ui.MailActivityGmail' )
        await this.driver.pause(3000);
    }

    async handleGmailLink() {
        await this.driver.pause(3000);
        const latestMail = await this.driver.$('//android.widget.TextView[@text="Device Registration Invitation"]');
        await latestMail.waitForDisplayed({ timeout: 10000 });
        await latestMail.click();
        await this.swipeUp();

        const textFull = await this.showFullText;
        if(await textFull.isDisplayed()) {
            await this.showFullText.click();
        }
       
        await this.swipeUp();
        await this.playStoreLink.click();
    }

    //Handle play store
    async handlePlayStoreRedirect(action: 'install' | 'open' | 'instanllNotOpen') {
        await this.driver.pause(2000);
        if(action === 'install') {
            const instalBtn = await this.playStoreInstallBtn;
            await instalBtn.click();
            console.log('Clicked Install on Play Store')

            
            const openBtn = await this.playStoreOpenBtn;
            if(openBtn) {
                await this.textInstallDone.waitForDisplayed({timeout: 60000})
                await openBtn.click();
                console.log('Clicked Open on Play Store');
            }
        } 
        else if(action ==='instanllNotOpen') {
            const instalBtn = await this.playStoreInstallBtn;
            await instalBtn.click();
            console.log('Clicked Install on Play Store')

            await this.driver.pause(8000);
        }
        else if(action ==='open') {
            await this.playStoreOpenBtn.click();
            await this.driver.pause(3000);
            console.log('App Open');
        }
        
    }
    async getTitle() {
        const title = await this.successTitle;
        await title.waitForDisplayed({timeout: 60000})
        return title.getText();
    }

    async handlePermisionPopup() {
        try {
            const allowBtn = await this.allowButton;
            if(await allowBtn.isDisplayed()) {
                await allowBtn.click()
                console.log('Đã allow permission')
            }
        } catch (error) {
            console.log('Không có permission popup')
        }
    }

    //Install app store
    async searchAndInstallApp(appName:string) {
        await this.driver.startActivity('com.android.vending', 'com.android.vending.AssetBrowserActivity');
        await this.driver.pause(3000);

        await this.searchIconBar.click();

        const searchBox = await this.playStoreSearchBox;
        await searchBox.waitForDisplayed({ timeout: 10000 });
        await searchBox.click();

        const searchInput = await this.playStoreSearchInput;
        await searchInput.waitForDisplayed({ timeout: 5000 });
        await searchInput.setValue(appName);

        await this.driver.pressKeyCode(66);
        await this.driver.pause(3000);

        const targetAppItem = await this.driver.$('android=new UiSelector().descriptionContains("360° Plus")');
        await targetAppItem.waitForDisplayed({ timeout: 3000 });
        await targetAppItem.click();
        await this.handlePlayStoreRedirect('instanllNotOpen');
    }
    //Install app firebase
    async searchAndInstallAppFromFirebase(version: string) {
        const firebasePackage ='dev.firebase.appdistribution'
        await this.driver.terminateApp(firebasePackage);
        await this.driver.activateApp(firebasePackage);
        await this.driver.pause(3000);

        await this.appFirebase.click();
        const searchBox = await this.searchAppFirebase;
        await searchBox.waitForDisplayed({ timeout: 8000 });
        await searchBox.click();
        await searchBox.setValue(version);
        await this.driver.pressKeyCode(66);
        await this.driver.pause(2000);

        await this.downloadBtnFirebase.click();
        

        const instalBtn =  await this.installAppFirebase;
        await instalBtn.waitForDisplayed({timeout: 60000})
        await instalBtn.click();
        await this.driver.pause(10000);

    }

    //Update firebase
    async searchAndUpdateAppFromFirebase(version: string) {
       const firebasePackage ='dev.firebase.appdistribution'
        await this.driver.terminateApp(firebasePackage);
        await this.driver.activateApp(firebasePackage);
        await this.driver.pause(3000);

        await this.appFirebase.click();
        const searchBox = await this.searchAppFirebase;
        await searchBox.waitForDisplayed({ timeout: 8000 });
        await searchBox.click();
        await searchBox.setValue(version);
        await this.driver.pressKeyCode(66);
        await this.driver.pause(2000);

        await this.downloadBtnFirebase.click();
        

        const instalBtn =  await this.installAppFirebase;
        await instalBtn.waitForDisplayed({timeout: 60000})
        await instalBtn.click();
        await this.driver.pause(10000);

    }

    async selectDeviceSendInviteCode(deviceName: string, email: string) {
        const deviceCheckbox = await this.checkboxDevice(deviceName);
       
        await this.menuButton.click();
        await this.devicePage.waitForDisplayed({timeout:3000});
        await this.devicePage.click();
        await this.driver.pause(3000)
        await this.swipeUp();

        await deviceCheckbox.waitForDisplayed({timeout: 3000});
        await deviceCheckbox.click();

        await this.moreActions.click();
        await this.sendInviteCode.click();
        await this.emailRecipent.click();
        await this.emailRecipent.setValue(email);
        await this.driver.pressKeyCode(66);
       
        await this.driver.pressKeyCode(4);
        await this.sendButton.waitForDisplayed({timeout:3000});
        await this.sendButton.click();
        await this.driver.pause(5000);
    }


    async enterInviteCode(value: string) {
        await this.driver.startActivity('com.knowmadics.threesixtyplus','com.knowmadics.app.threesixtyprotect.registration.InviteActivity');
        await this.inviteCodeInput.waitForDisplayed({timeout: 3000});
        await this.inviteCodeInput.setValue(value);
        await this.btnRegister.click();
        await this.successTitle.waitForDisplayed({timeout: 8000})
    }

    
}