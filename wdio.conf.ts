

export const config = {

    runner: 'local',

    specs: [
        'src/**/*.test.ts',
    ],

    maxInstances: 1,

    framework: 'mocha',

    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: false,
                disableWebdriverScreenshotsReporting: false
            },
            
        ]
    ],

    mochaOpts: {
        timeout: 120000
    },

    services: [
        [
            'appium',
            {
                command: 'appium'
            }
        ]
    ],

    capabilities: [
        {
            platformName: 'Android',

            'appium:automationName': 'UiAutomator2',

            'appium:appPackage':
                'com.android.chrome',

            'appium:appActivity':
                'com.google.android.apps.chrome.Main',

            'appium:noReset': true
        }
    ]
}