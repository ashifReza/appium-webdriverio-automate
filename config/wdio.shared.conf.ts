import { mkdir } from 'node:fs/promises';

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** Settings both platforms use. Each platform file adds its own device. */
export const shared: Omit<WebdriverIO.Config, 'capabilities'> = {
    specs: ['../test/specs/**/*.spec.ts'],
    maxInstances: 1,
    logLevel: 'warn',
    waitforTimeout: 20_000,
    // The first iOS session builds Appium's helper app, which takes minutes
    connectionRetryTimeout: 600_000,
    connectionRetryCount: 1,
    framework: 'mocha',
    mochaOpts: { ui: 'bdd', timeout: 180_000 },
    services: [['appium', { args: { log: './logs/appium.log' } }]],
    reporters: [
        'spec',
        ['junit', {
            outputDir: './reports/junit',
            outputFileFormat: ({ cid }: { cid: string }) => `results-${cid}.xml`,
        }],
    ],

    afterTest: async (test, _context, { passed }) => {
        if (!passed) {
            await mkdir('reports/screenshots', { recursive: true });
            await driver.saveScreenshot(`reports/screenshots/${slug(`${test.parent} ${test.title}`)}.png`);
        }
    },
};
