const config = require('./config');
const EnelBot = require('./bots/providers/EnelBot');
const DummyBot = require('./bots/providers/DummyBot');
const cron = require('node-cron');

async function checkBoletos() {
    console.log(`\n[${new Date().toLocaleString()}] --- Iniciando Verificação de Boletos ---`);

    const bots = [];

    // Adiciona o DummyBot para testar nossa base de forma segura
    bots.push(
        new DummyBot({
            headless: false, // Deixar false para vermos o navegador abrindo e clicando
            downloadDir: config.general.downloadDir,
        })
    );

    // Initialize Enel Bot if credentials exist
    if (config.enel.cpfCnpj && config.enel.password) {
        bots.push(
            new EnelBot({
                cpfCnpj: config.enel.cpfCnpj,
                password: config.enel.password,
                headless: config.general.headless,
                downloadDir: config.general.downloadDir,
            })
        );
    } else {
        console.log('[Aviso] Credenciais da Enel não encontradas no .env. Pulando bot da Enel.');
    }

    // Run all bots sequentially (or Promise.all for parallel)
    for (const bot of bots) {
        console.log(`\nIniciando execução do provedor: ${bot.providerName}`);
        await bot.run();
        console.log(`Finalizada execução do provedor: ${bot.providerName}`);
    }

    console.log(`\n[${new Date().toLocaleString()}] --- Verificação finalizada. Aguardando próximo ciclo... ---`);
}

// Para teste, vamos configurar para rodar a cada 1 minuto: '* * * * *'
// Para rodar todos os dias às 08:00 da manhã, use: '0 8 * * *'
console.log('🤖 Robô de Boletos iniciado e aguardando agendamentos...');

// Executa imediatamente uma vez para não ter que esperar o primeiro minuto dar certo
checkBoletos().catch(err => {
    console.error('Erro na execução principal:', err);
});

// Agenda para rodar continuamente a cada 1 minuto
cron.schedule('* * * * *', () => {
    checkBoletos().catch(err => {
        console.error('Erro na execução agendada:', err);
    });
});
