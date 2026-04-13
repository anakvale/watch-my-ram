const os = require('os');

// Atualiza os dados a cada 1 segundo
setInterval(() => {
    const {platform, arch, totalmem, freemem} = os;
    
    // Conversão de bytes para GB
    const tRam = totalmem() / 1024 / 1024 / 1024;
    const fRam = freemem() / 1024 / 1024 / 1024;

    // Cálculo da porcentagem de uso da RAM
    const usageRam = ((tRam - fRam) / tRam) * 100;

    const stats = {
        OS: platform(),
        Arch: arch(),
        TotalRAM: `${tRam.toFixed(2)} GB`,
        FreeRAM: `${fRam.toFixed(2)} GB`,
        Usage: `${usageRam.toFixed(2)} %`
    };

    console.clear();
    console.table(stats);

    // Disponibiliza os dados para outros módulos
    exports.stats = stats;

}, 1000);
