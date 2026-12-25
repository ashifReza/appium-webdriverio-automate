# Mobile tests with WebdriverIO and Appium

[![Mobile tests](https://github.com/ashifReza/appium-webdriverio-automate/actions/workflows/mobile-tests.yml/badge.svg)](https://github.com/ashifReza/appium-webdriverio-automate/actions/workflows/mobile-tests.yml)

One set of TypeScript tests for both Android and iOS, against WebdriverIO's public [native demo app](https://github.com/webdriverio/native-demo-app). GitHub Actions runs it on an Android emulator for every change. The iPhone run is started by hand from the Actions tab, and is still being made reliable on GitHub's simulators.

## What it checks

| Area | Tests |
| --- | --- |
| Login and sign up | Success messages, and refusing an invalid email, a short password or passwords that don't match |
| Forms | Typing, the switch, the dropdown, all three alert buttons, and a disabled button |
| Swipe | Moving through the cards in both directions, and scrolling to a hidden logo |
| Navigation | The home screen on launch, and every main screen from the tab bar |

## How it is built

```
config/            shared settings, plus one file per platform
test/specs/        the tests, with no selectors in them
test/screens/      page objects: how to find and use each screen
test/screens/components/   tab bar, native alert and dropdown picker
```

- **One test, two platforms.** Page objects handle the differences between Android and iOS.
- **Independent tests.** The app is closed and reopened before each test, so order doesn't matter.
- **Easy to debug.** A failed test saves a screenshot, and each run produces an HTML report made with my own [neuron-reporter](https://github.com/ashifReza/neuron-reporter).

## Run it

You need Node.js 22 or newer. Android also needs the Android SDK, Java and a running emulator. iOS needs a Mac with Xcode.

```sh
npm install

npm run app:android   # download the demo app
npm run test:android

npm run app:ios
npm run test:ios

npm run report        # writes reports/index.html
```

To choose an iPhone simulator, set `IOS_DEVICE` and `IOS_VERSION`, for example `IOS_DEVICE="iPhone 16" IOS_VERSION=18.5`.
