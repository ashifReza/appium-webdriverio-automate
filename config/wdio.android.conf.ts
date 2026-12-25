import { resolve } from 'node:path';
import { shared } from './wdio.shared.conf.js';

export const config: WebdriverIO.Config = {
    ...shared,
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.ANDROID_DEVICE ?? 'Android Emulator',
        'appium:app': resolve('apps/android.wdio.native.app.v2.2.0.apk'),
        'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
        'appium:orientation': 'PORTRAIT',
        'appium:disableWindowAnimation': true,
        'appium:adbExecTimeout': 120_000,
        'appium:uiautomator2ServerInstallTimeout': 120_000,
        'appium:newCommandTimeout': 240,
    }],
};
