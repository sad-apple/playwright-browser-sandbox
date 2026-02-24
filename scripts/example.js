const { chromium } = require('playwright');

(async () => {
    console.log('🚀 Playwright 基础示例');
    
    // 启动浏览器
    const browser = await chromium.launch({ 
        headless: true,  // 无头模式
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    // 创建新页面
    const page = await browser.newPage();
    
    // 访问网站
    console.log('🌐 访问 example.com...');
    await page.goto('https://example.com');
    
    // 获取页面信息
    const title = await page.title();
    const url = page.url();
    console.log(`📄 标题: ${title}`);
    console.log(`🔗 URL: ${url}`);
    
    // 截图
    await page.screenshot({ 
        path: '/home/pwuser/screenshots/example.png' 
    });
    console.log('📸 截图已保存');
    
    // 关闭浏览器
    await browser.close();
    console.log('✅ 完成！');
})();
