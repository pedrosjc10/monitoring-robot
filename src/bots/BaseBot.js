const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

class BaseBot {
  constructor(config = {}) {
    this.headless = config.headless ?? true;
    this.downloadDir = path.resolve(config.downloadDir || './downloads');
    this.browser = null;
    this.context = null;
    this.page = null;
    
    // Ensure download directory exists
    if (!fs.existsSync(this.downloadDir)) {
      fs.mkdirSync(this.downloadDir, { recursive: true });
    }
  }

  async init() {
    this.browser = await chromium.launch({ headless: this.headless });
    this.context = await this.browser.newContext({
      acceptDownloads: true
    });
    this.page = await this.context.newPage();
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
    }
  }

  /**
   * Helper to wait for a specific time
   * @param {number} ms 
   */
  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = BaseBot;
