const puppeteer = require('puppeteer');
const fs = require('fs').promises;
const path = require('path');

async function scrapeJob() {
    console.log("Launching browser...");
    
    const browser = await puppeteer.launch({
        headless: "new",
        args: ['--no-sandbox']
    });
    
    try {
        const page = await browser.newPage();
        
        // Set viewport to a common resolution
        await page.setViewport({ width: 1366, height: 768 });

        // Navigate to the job page
        await page.goto('https://www.seek.com.au/job/86893060', {
            waitUntil: 'networkidle0',
            timeout: 30000
        });

        // Wait for job content to load
        await page.waitForSelector('div[data-automation="job-detail-content"]', { timeout: 10000 });
        
        console.log("Page loaded successfully!");

        // Get both the HTML and any interesting data from the page
        const html = await page.content();
        
        // Save the HTML
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const fileName = `job-86893060-${timestamp}.html`;
        const filePath = path.join(__dirname, 'data', fileName);
        await fs.writeFile(filePath, html);
        console.log(`Saved HTML to: ${fileName}`);

    } catch (error) {
        console.error('An error occurred:', error);
    } finally {
        await browser.close();
        console.log("Browser closed.");
    }
}

// Run the scraper
scrapeJob().catch(console.error);
