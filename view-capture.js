const fs = require('fs');

const data = JSON.parse(fs.readFileSync('captured-traffic.json', 'utf-8'));

console.log('='.repeat(80));
console.log('📊 RELATÓRIO DE CAPTURA DE TRÁFEGO');
console.log('='.repeat(80));
console.log(`\n🌐 URL: ${data.url}`);
console.log(`📅 Capturado em: ${data.capturedAt}`);
console.log(`📈 Total de requisições: ${data.totalRequests}`);
console.log(`📦 Total de eventos: ${data.traffic.length}\n`);

console.log('='.repeat(80));
console.log('📋 RESUMO POR TIPO');
console.log('='.repeat(80));

const stats = {
    REQUEST: 0,
    RESPONSE: 0,
    COOKIES: 0,
    LOCAL_STORAGE: 0,
    SESSION_STORAGE: 0,
    ERROR: 0
};

data.traffic.forEach(item => {
    stats[item.type] = (stats[item.type] || 0) + 1;
});

Object.entries(stats).forEach(([type, count]) => {
    if (count > 0) {
        console.log(`  ${type.padEnd(20)}: ${count}`);
    }
});

console.log('\n' + '='.repeat(80));
console.log('🍪 COOKIES CAPTURADOS');
console.log('='.repeat(80));

const cookiesBefore = data.traffic.find(x => x.type === 'COOKIES' && x.stage === 'BEFORE_NAVIGATION');
const cookiesAfter = data.traffic.find(x => x.type === 'COOKIES' && x.stage === 'AFTER_NAVIGATION');

if (cookiesBefore) {
    console.log(`\nAntes da navegação: ${cookiesBefore.cookies.length} cookies`);
    cookiesBefore.cookies.forEach(cookie => {
        console.log(`  - ${cookie.name} = ${cookie.value.substring(0, 50)}${cookie.value.length > 50 ? '...' : ''}`);
    });
}

if (cookiesAfter) {
    console.log(`\nDepois da navegação: ${cookiesAfter.cookies.length} cookies`);
    cookiesAfter.cookies.forEach(cookie => {
        console.log(`  - ${cookie.name} = ${cookie.value.substring(0, 50)}${cookie.value.length > 50 ? '...' : ''}`);
    });
}

console.log('\n' + '='.repeat(80));
console.log('🌐 REQUISIÇÕES HTTP (em ordem cronológica)');
console.log('='.repeat(80));

let reqNum = 1;
data.traffic.forEach((item, index) => {
    if (item.type === 'REQUEST') {
        const response = data.traffic.find((r, idx) => idx > index && r.type === 'RESPONSE' && r.url === item.url);
        const status = response ? response.status : '?';
        console.log(`\n[${reqNum++}] ${item.method} ${item.url}`);
        console.log(`    Status: ${status}`);
        console.log(`    Tipo: ${item.resourceType}`);
        console.log(`    Timestamp: ${item.timestamp}`);
        
        if (item.headers) {
            const importantHeaders = ['authorization', 'cookie', 'content-type', 'user-agent', 'referer'];
            const foundHeaders = Object.entries(item.headers)
                .filter(([key]) => importantHeaders.includes(key.toLowerCase()));
            if (foundHeaders.length > 0) {
                console.log(`    Headers importantes:`);
                foundHeaders.forEach(([key, value]) => {
                    const displayValue = key.toLowerCase() === 'authorization' || key.toLowerCase() === 'cookie' 
                        ? value.substring(0, 30) + '...' 
                        : value;
                    console.log(`      ${key}: ${displayValue}`);
                });
            }
        }
        
        if (item.postData) {
            console.log(`    POST Data: ${item.postData.substring(0, 100)}${item.postData.length > 100 ? '...' : ''}`);
        }
        
        if (response && response.bodyText) {
            const bodyPreview = response.bodyText.substring(0, 150);
            console.log(`    Response Body Preview: ${bodyPreview}${response.bodyText.length > 150 ? '...' : ''}`);
        }
    }
});

console.log('\n' + '='.repeat(80));
console.log('💾 ARMAZENAMENTO LOCAL');
console.log('='.repeat(80));

const localStorage = data.traffic.find(x => x.type === 'LOCAL_STORAGE');
const sessionStorage = data.traffic.find(x => x.type === 'SESSION_STORAGE');

if (localStorage && Object.keys(localStorage.data).length > 0) {
    console.log('\nLocalStorage:');
    Object.entries(localStorage.data).forEach(([key, value]) => {
        console.log(`  ${key} = ${String(value).substring(0, 100)}${String(value).length > 100 ? '...' : ''}`);
    });
} else {
    console.log('\nLocalStorage: vazio');
}

if (sessionStorage && Object.keys(sessionStorage.data).length > 0) {
    console.log('\nSessionStorage:');
    Object.entries(sessionStorage.data).forEach(([key, value]) => {
        console.log(`  ${key} = ${String(value).substring(0, 100)}${String(value).length > 100 ? '...' : ''}`);
    });
} else {
    console.log('\nSessionStorage: vazio');
}

console.log('\n' + '='.repeat(80));
console.log('✅ Captura completa! Todos os dados estão em captured-traffic.json');
console.log('='.repeat(80));
