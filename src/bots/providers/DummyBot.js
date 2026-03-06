const BaseBot = require('../BaseBot');
const path = require('path');

class DummyBot extends BaseBot {
    constructor(config = {}) {
        super(config);
        this.providerName = 'DummyTestSite';
    }

    async login() {
        console.log(`[${this.providerName}] Acessando site de teste seguro...`);
        // Usaremos um site de teste público comum para QA
        await this.page.goto('https://the-internet.herokuapp.com/login');

        console.log(`[${this.providerName}] Preenchendo credenciais de teste (tomsmith/SuperSecretPassword!)...`);
        await this.page.fill('#username', 'tomsmith');
        await this.page.fill('#password', 'SuperSecretPassword!');

        console.log(`[${this.providerName}] Clicando em login...`);
        await this.page.click('button[type="submit"]');

        // Esperar um pouco para vermos (se não estiver headless)
        await this.sleep(2000);
    }

    async downloadBoletos() {
        console.log(`[${this.providerName}] Navegando para página fictícia de downloads...`);
        await this.page.goto('https://the-internet.herokuapp.com/download');

        console.log(`[${this.providerName}] Tentando baixar um arquivo de teste...`);

        // Tentar clicar no primeiro link de download na página
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.click('.example a:first-of-type');
        const download = await downloadPromise;

        const filePath = path.join(this.downloadDir, download.suggestedFilename());
        await download.saveAs(filePath);
        console.log(`[${this.providerName}] Arquivo baixado com sucesso em: ${filePath}`);

        // Esperar um pouco para apreciarmos
        await this.sleep(2000);
    }

    async run() {
        try {
            await this.init();
            await this.login();
            await this.downloadBoletos();
        } catch (error) {
            console.error(`[${this.providerName}] Erro durante a execução:`, error);
        } finally {
            await this.close();
        }
    }
}

module.exports = DummyBot;
