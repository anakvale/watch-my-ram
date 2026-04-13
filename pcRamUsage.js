const os = require('os');

setInterval(() => {
    const {platform, arch, totalmem, freemem} = os;
    const tRam = totalmem() / 1024 / 1024 / 1024;
    const fRam = freemem() / 1024 / 1024 / 1024;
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
    exports.stats = stats;
}, 1000);
