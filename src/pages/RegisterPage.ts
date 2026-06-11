export class RegisterPage {
    private driver: any;
    
    //Locator
    private get inviteCodeInput() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/tf_invite_code')};
    private get btnRegister() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_register') };
    private get btnPanel() { return this.driver.$('id:android:id/button1') };
    private get titleTemplate() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/title_template') };
    private get btnStarted() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_start') };
    private get btnStartMap() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_start') };
    private get checkinView() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/checkin_view') };
    private get messageError() { return this.driver.$('id:android:id/message') };
    

    constructor(driver:any) {
        this.driver = driver
    }

    //Actions
    async enterInviteCode(value: string) {

        await this.inviteCodeInput.waitForDisplayed({timeout: 3000});
        await this.inviteCodeInput.setValue(value);
        await this.btnRegister.click();

        await this.titleTemplate.waitForDisplayed({timeout: 8000})
        
    }
    async clickPanel() {
        await this.btnPanel.click();
    }

    async registerSuccess() {
        await this.btnStarted.click();      
        await this.btnStartMap.click();
    }

    async mapViewDisplay() {
        await this.checkinView.waitForDisplayed({timeout: 4000})
        return this.checkinView.isDisplayed();
    }

    async getErrorMessage() {
        await this.messageError.waitForDisplayed({timeout: 5000});
        return this.messageError.getText();
    }

}