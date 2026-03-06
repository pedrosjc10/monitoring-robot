require('dotenv').config();

module.exports = {
    enel: {
        cpfCnpj: process.env.ENEL_CPF_CNPJ,
        password: process.env.ENEL_PASSWORD,
    },
    general: {
        downloadDir: process.env.DOWNLOAD_DIR || './downloads',
        headless: process.env.HEADLESS_MODE === 'true'
    }
};
