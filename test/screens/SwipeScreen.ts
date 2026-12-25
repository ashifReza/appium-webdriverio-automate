import Screen from './Screen.js';

class SwipeScreen extends Screen {
    constructor() {
        super('Swipe', '~Swipe-screen');
    }

    get hiddenLogo() {
        return $('~WebdriverIO logo');
    }

    async findHiddenLogo() {
        await this.hiddenLogo.scrollIntoView({
            scrollableElement: await this.container,
            maxScrolls: 5,
            percent: 0.9,
        });
    }

    /**
     * Swipes to a card, counted from 0. The carousel springs back when it misses the speed of a swipe,
     * which happens on slow emulators, so a card that has not moved is swiped again, up to 3 times in all.
     */
    async swipeToCard(index: number, direction: 'left' | 'right') {
        for (let attempt = 1; attempt < 3; attempt++) {
            await this.swipeCards(direction);
            if (await this.waitForCard(index, 5_000).then(() => true, () => false)) return;
            console.log(`Swipe ${attempt} to card ${index} was ignored, swiping again`);
        }
        await this.swipeCards(direction);
        await this.waitForCard(index);
    }

    /** Waits until the card has settled at the start of the carousel. */
    async waitForCard(index: number, timeout?: number) {
        const card = this.byTestId(`__CAROUSEL_ITEM_${index}__`);
        const carousel = this.byTestId('Carousel');
        // The card must stay put for a second, so the next swipe starts from a still carousel
        let checksInPlace = 0;
        await driver.waitUntil(async () => {
            const inPlace = await card.isExisting()
                && Math.abs(await card.getLocation('x') - await carousel.getLocation('x')) < 5;
            checksInPlace = inPlace ? checksInPlace + 1 : 0;
            return checksInPlace >= 3;
        }, { interval: 500, timeoutMsg: `Card ${index} did not become the current card`, ...(timeout && { timeout }) });
    }

    private async swipeCards(direction: 'left' | 'right') {
        const carousel = await this.byTestId('Carousel').getElement();
        if (driver.isAndroid) {
            // The carousel ignores driver.swipe() more often than Android's own swipe
            await driver.execute('mobile: swipeGesture', { elementId: carousel.elementId, direction, percent: 0.8 });
        } else {
            await driver.swipe({ direction, scrollableElement: carousel, percent: 0.8 });
        }
    }

    private byTestId(id: string) {
        return $(driver.isAndroid ? `//*[@resource-id="${id}"]` : `~${id}`);
    }
}

export default new SwipeScreen();
