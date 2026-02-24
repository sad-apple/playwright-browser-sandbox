const { chromium } = require('playwright');

(async () => {
    console.log('🚀 测试访问 Google...');
    
    const browser = await chromium.launch({ 
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-gpu',
            '--disable-dev-shm-usage'
        ]
    });
    
    const context = await browser.newContext();
    const page = await context.newPage();
    
    try {
        await page.goto('https://www.google.com', { 
            waitUntil: 'domcontentloaded',
            timeout: 30000 
        });
        
        const title = await page.title();
        console.log('✅ 访问成功！页面标题:', title);
        
        await page.screenshot({ 
            path: '/home/pwuser/screenshots/google-test.png',
            fullPage: true 
        });
        console.log('📸 截图已保存到 screenshots/google-test.png');
        
    } catch (error) {
        console.log('❌ 访问失败:', error.message);
    }
    
    await context.close();
    await browser.close();
})();
