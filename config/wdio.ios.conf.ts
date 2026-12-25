import { resolve } from 'node:path';
import { shared } from './wdio.shared.conf.js';

export const config: WebdriverIO.Config = {
    ...shared,
    capabilities: [{
        platformName: 'iOS',
        'appium:automationName': 'XCUITest',
        'appium:deviceName': process.env.IOS_DEVICE ?? 'iPhone 16',
        // Set these to pick an exact simulator
        ...(process.env.IOS_VERSION && { 'appium:platformVersion': process.env.IOS_VERSION }),
        ...(process.env.IOS_UDID && { 'appium:udid': process.env.IOS_UDID }),
        'appium:app': resolve('apps/ios.simulator.wdio.native.app.v2.2.0.zip'),
        'appium:orientation': 'PORTRAIT',
        // Slow simulators lose key presses at higher speeds
        'appium:maxTypingFrequency': 10,
        // Otherwise iOS covers the password boxes with a suggested password and ignores the typing.
        // Spread in because WebdriverIO's types don't list this setting yet.
        ...{ 'appium:autoFillPasswords': false },
        // Nobody watches the simulator on CI, and opening its window there means a slow restart
        'appium:isHeadless': Boolean(process.env.CI),
        'appium:wdaLaunchTimeout': 480_000,
        'appium:simulatorStartupTimeout': 300_000,
        'appium:newCommandTimeout': 240,
    }],
};
