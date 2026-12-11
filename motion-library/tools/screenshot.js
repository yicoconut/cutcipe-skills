const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function takeScreenshots() {
    const screenshotDir = path.join(__dirname, '../screenshots');
    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
    }

    const browser = await chromium.launch({ headless: true });
    
    try {
        // Desktop screenshots (1440x900)
        console.log('Taking desktop screenshots...');
        const desktopContext = await browser.newContext({
            viewport: { width: 1440, height: 900 },
            deviceScaleFactor: 1
        });
        
        const desktopPage = await desktopContext.newPage();
        
        // Chinese version
        await desktopPage.goto('http://localhost:8080');
        await desktopPage.waitForTimeout(3000); // Wait for animations to load
        await desktopPage.screenshot({ 
            path: path.join(screenshotDir, 'desktop-zh-home.png'),
            fullPage: false
        });
        console.log('✓ Desktop Chinese home');
        
        // Scroll to gallery
        await desktopPage.evaluate(() => window.scrollTo(0, 600));
        await desktopPage.waitForTimeout(1000);
        await desktopPage.screenshot({ 
            path: path.join(screenshotDir, 'desktop-zh-gallery.png'),
            fullPage: false
        });
        console.log('✓ Desktop Chinese gallery');
        
        // Click first item to open detail
        await desktopPage.evaluate(() => window.scrollTo(0, 600));
        await desktopPage.waitForTimeout(500);
        await desktopPage.click('.tile:first-child .tile-canvas');
        await desktopPage.waitForTimeout(1000);
        await desktopPage.screenshot({ 
            path: path.join(screenshotDir, 'desktop-zh-detail.png'),
            fullPage: false
        });
        console.log('✓ Desktop Chinese detail');
        
        // Close modal
        await desktopPage.click('.detail-close');
        await desktopPage.waitForTimeout(500);
        
        // Switch to English
        await desktopPage.evaluate(() => window.scrollTo(0, 0));
        await desktopPage.click('[data-lang="en"]');
        await desktopPage.waitForTimeout(1500);
        await desktopPage.screenshot({ 
            path: path.join(screenshotDir, 'desktop-en-home.png'),
            fullPage: false
        });
        console.log('✓ Desktop English home');
        
        await desktopPage.evaluate(() => window.scrollTo(0, 600));
        await desktopPage.waitForTimeout(1000);
        await desktopPage.screenshot({ 
            path: path.join(screenshotDir, 'desktop-en-gallery.png'),
            fullPage: false
        });
        console.log('✓ Desktop English gallery');
        
        await desktopContext.close();
        
        // Mobile screenshots (390x844)
        console.log('Taking mobile screenshots...');
        const mobileContext = await browser.newContext({
            viewport: { width: 390, height: 844 },
            deviceScaleFactor: 2,
            hasTouch: true
        });
        
        const mobilePage = await mobileContext.newPage();
        
        // Chinese version
        await mobilePage.goto('http://localhost:8080');
        await mobilePage.waitForTimeout(3000);
        await mobilePage.screenshot({ 
            path: path.join(screenshotDir, 'mobile-zh-home.png'),
            fullPage: false
        });
        console.log('✓ Mobile Chinese home');
        
        await mobilePage.evaluate(() => window.scrollTo(0, 600));
        await mobilePage.waitForTimeout(1000);
        await mobilePage.screenshot({ 
            path: path.join(screenshotDir, 'mobile-zh-gallery.png'),
            fullPage: false
        });
        console.log('✓ Mobile Chinese gallery');
        
        // Switch to English
        await mobilePage.evaluate(() => window.scrollTo(0, 0));
        await mobilePage.click('[data-lang="en"]');
        await mobilePage.waitForTimeout(1500);
        await mobilePage.screenshot({ 
            path: path.join(screenshotDir, 'mobile-en-home.png'),
            fullPage: false
        });
        console.log('✓ Mobile English home');
        
        await mobilePage.evaluate(() => window.scrollTo(0, 600));
        await mobilePage.waitForTimeout(1000);
        await mobilePage.screenshot({ 
            path: path.join(screenshotDir, 'mobile-en-gallery.png'),
            fullPage: false
        });
        console.log('✓ Mobile English gallery');
        
        await mobileContext.close();
        
        console.log('\nAll screenshots saved to:', screenshotDir);
    } catch (error) {
        console.error('Error taking screenshots:', error);
        throw error;
    } finally {
        await browser.close();
    }
}

takeScreenshots().catch(console.error);
