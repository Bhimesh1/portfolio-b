import puppeteer from 'puppeteer';
import path from 'path';

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Set viewport to desktop size
    await page.setViewport({ width: 1920, height: 1080 });

    console.log('Navigating to localhost:5174...');
    await page.goto('http://localhost:5174', { waitUntil: 'networkidle0' });

    // Add a small delay for animations
    await new Promise(r => setTimeout(r, 2000));

    // Screenshot Landing
    console.log('Taking landing screenshot...');
    await page.screenshot({ path: 'public/img/portfolio/landing.webp', type: 'webp' });

    // Scroll to detail view (e.g. About section) and screenshot
    // Or just take a screenshot of the "About" section specifically if possible, 
    // but for now let's just take a scrolled screenshot as "detail" or the "Selected Projects" section.
    // The user wants "hover photo" -> this is usually a detail shot. 
    // Let's scroll to the "About" section which has "Hi, I'm Bhimesh".

    const aboutSection = await page.$('#about');
    if (aboutSection) {
        console.log('Taking about section screenshot...');
        // We can just scroll there and take a viewport screenshot, or screenshot the element.
        // Let's screenshot the viewport after scrolling.
        await aboutSection.scrollIntoView();
        await new Promise(r => setTimeout(r, 1000));
        await page.screenshot({ path: 'public/img/portfolio/about.webp', type: 'webp' });
    } else {
        console.log('About section not found, taking generic screenshot');
        await page.screenshot({ path: 'public/img/portfolio/about.webp', type: 'webp' });
    }

    await browser.close();
    console.log('Done.');
})();
