import puppeteer from 'puppeteer';
import http from 'http';

const waitForServer = () => {
  return new Promise((resolve) => {
    const check = () => {
      http.get('http://localhost:5173/', (res) => {
        if (res.statusCode === 200) {
          resolve();
        } else {
          setTimeout(check, 500);
        }
      }).on('error', () => {
        setTimeout(check, 500);
      });
    };
    check();
  });
};

console.log('Waiting for Vite server...');
await waitForServer();
console.log('Server is up. Launching Puppeteer...');

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();

await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

await new Promise(r => setTimeout(r, 2000));

console.log('Generating PDF...');
await page.pdf({
  path: 'C:/Users/hello/OneDrive/Desktop/Offer_Letter.pdf',
  format: 'A4',
  printBackground: true,
  scale: 0.95
});

console.log('PDF generated at C:/Users/hello/OneDrive/Desktop/Offer_Letter.pdf');
await browser.close();
process.exit(0);
