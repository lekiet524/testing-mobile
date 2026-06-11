export class MapPage {
    private driver: any;

    //Locator
    private get checkinView() { return this.driver.$('id:com.knowmadics.threesixtyplus:id/checkin_view')};
    private get btnCheckin() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_check_in')};
    private get checkinInput() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/edt_locationName')};
    private get btnSubmit() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/btn_submit')};
    private get textCheckinSuccess() {return this.driver.$('id:com.knowmadics.threesixtyplus:id/snackbar_text')}


    constructor(driver:any) {
        this.driver = driver;
    }

    //Actions
    async isMapViewDisplayed() {
        await this.checkinView.waitForDisplayed({timeout: 3000});
        return this.checkinView.isDisplayed();
    }

    async clickCheckin() {
        await this.btnCheckin.click();
    }

    async enterCheckinName(message: string) {
        await this.checkinInput.waitForDisplayed({timeout: 5000});
        await this.checkinInput.setValue(message);     
    }


    async clickSubmitCheckin() {
        await this.btnSubmit.click();
    }

    async isSubmitBtnClickable() {
        const clickalbeAttr = await this.btnSubmit.getAttribute('clickable');

        return clickalbeAttr === 'true';
    }

    async textCheckinSuccessDisplay() {
        await this.textCheckinSuccess.waitForDisplayed({timeout: 2000});
        return this.textCheckinSuccess.isDisplayed();
    }


}