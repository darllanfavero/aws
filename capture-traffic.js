const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const URL = 'https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/';
const OUTPUT_FILE = 'captured-traffic.json';

async function captureAllTraffic() {
    console.log('🚀 Iniciando captura de tráfego...');
    console.log(`📡 URL: ${URL}`);
    
    const browser = await puppeteer.launch({
        headless: 'new', // Modo headless para servidor sem display
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-gpu',
            '--disable-software-rasterizer',
            '--disable-extensions',
            '--disable-background-networking',
            '--disable-background-timer-throttling',
            '--disable-backgrounding-occluded-windows',
            '--disable-breakpad',
            '--disable-client-side-phishing-detection',
            '--disable-default-apps',
            '--disable-features=TranslateUI',
            '--disable-hang-monitor',
            '--disable-ipc-flooding-protection',
            '--disable-popup-blocking',
            '--disable-prompt-on-repost',
            '--disable-renderer-backgrounding',
            '--disable-sync',
            '--disable-translate',
            '--metrics-recording-only',
            '--no-first-run',
            '--safebrowsing-disable-auto-update',
            '--enable-automation',
            '--password-store=basic',
            '--use-mock-keychain'
        ]
    });

    const page = await browser.newPage();
    
    // Array para armazenar todas as requisições/respostas em ordem
    const trafficLog = [];
    let requestCounter = 0;

    // Interceptar todas as requisições
    await page.setRequestInterception(true);
    
    page.on('request', (request) => {
        requestCounter++;
        const requestId = requestCounter;
        const timestamp = new Date().toISOString();
        
        const requestData = {
            id: requestId,
            timestamp: timestamp,
            type: 'REQUEST',
            method: request.method(),
            url: request.url(),
            headers: request.headers(),
            postData: request.postData(),
            resourceType: request.resourceType(),
            frame: request.frame() ? request.frame().url() : null,
            isNavigationRequest: request.isNavigationRequest(),
        };

        trafficLog.push(requestData);
        console.log(`[${requestId}] ${request.method()} ${request.url()}`);
        
        // Continuar com a requisição
        request.continue();
    });

    // Interceptar todas as respostas
    page.on('response', async (response) => {
        const requestId = response.request()._requestId || trafficLog.length;
        const timestamp = new Date().toISOString();
        
        let responseBody = null;
        let responseBodyText = null;
        
        try {
            // Tentar obter o corpo da resposta
            const contentType = response.headers()['content-type'] || '';
            
            if (contentType.includes('application/json') || 
                contentType.includes('text/') ||
                contentType.includes('application/javascript') ||
                contentType.includes('application/xml')) {
                responseBodyText = await response.text();
            } else if (contentType.includes('application/octet-stream') ||
                       contentType.includes('image/') ||
                       contentType.includes('video/') ||
                       contentType.includes('audio/')) {
                // Para binários, salvar como base64
                const buffer = await response.buffer();
                responseBody = buffer.toString('base64');
            } else {
                try {
                    responseBodyText = await response.text();
                } catch (e) {
                    // Se falhar, tentar como buffer
                    try {
                        const buffer = await response.buffer();
                        responseBody = buffer.toString('base64');
                    } catch (e2) {
                        responseBodyText = '[Não foi possível capturar o corpo da resposta]';
                    }
                }
            }
        } catch (error) {
            responseBodyText = `[Erro ao capturar corpo: ${error.message}]`;
        }

        const responseData = {
            id: requestId,
            timestamp: timestamp,
            type: 'RESPONSE',
            url: response.url(),
            status: response.status(),
            statusText: response.statusText(),
            headers: response.headers(),
            body: responseBody,
            bodyText: responseBodyText,
            fromCache: response.fromCache(),
            fromServiceWorker: response.fromServiceWorker(),
        };

        // Encontrar a requisição correspondente e adicionar a resposta
        const requestIndex = trafficLog.findIndex(req => req.id === requestId && req.type === 'REQUEST');
        if (requestIndex !== -1) {
            trafficLog.splice(requestIndex + 1, 0, responseData);
        } else {
            trafficLog.push(responseData);
        }
        
        console.log(`[${requestId}] ← ${response.status()} ${response.url()}`);
    });

    // Capturar cookies antes e depois
    const cookiesBefore = await page.cookies();
    trafficLog.push({
        id: 'cookies-before',
        timestamp: new Date().toISOString(),
        type: 'COOKIES',
        stage: 'BEFORE_NAVIGATION',
        cookies: cookiesBefore
    });

    console.log('🌐 Navegando para a página...');
    
    try {
        // Navegar para a página e esperar até que a rede esteja idle
        await page.goto(URL, {
            waitUntil: 'networkidle2',
            timeout: 60000
        });

        console.log('⏳ Aguardando carregamento completo (10 segundos)...');
        // Aguardar um pouco mais para capturar requisições assíncronas
        await page.waitForTimeout(10000);

        // Capturar cookies após o carregamento
        const cookiesAfter = await page.cookies();
        trafficLog.push({
            id: 'cookies-after',
            timestamp: new Date().toISOString(),
            type: 'COOKIES',
            stage: 'AFTER_NAVIGATION',
            cookies: cookiesAfter
        });

        // Capturar localStorage
        const localStorage = await page.evaluate(() => {
            const items = {};
            for (let i = 0; i < window.localStorage.length; i++) {
                const key = window.localStorage.key(i);
                items[key] = window.localStorage.getItem(key);
            }
            return items;
        });

        trafficLog.push({
            id: 'localStorage',
            timestamp: new Date().toISOString(),
            type: 'LOCAL_STORAGE',
            data: localStorage
        });

        // Capturar sessionStorage
        const sessionStorage = await page.evaluate(() => {
            const items = {};
            for (let i = 0; i < window.sessionStorage.length; i++) {
                const key = window.sessionStorage.key(i);
                items[key] = window.sessionStorage.getItem(key);
            }
            return items;
        });

        trafficLog.push({
            id: 'sessionStorage',
            timestamp: new Date().toISOString(),
            type: 'SESSION_STORAGE',
            data: sessionStorage
        });

        console.log(`✅ Captura concluída! Total de requisições: ${requestCounter}`);
        
    } catch (error) {
        console.error('❌ Erro durante a navegação:', error.message);
        trafficLog.push({
            id: 'error',
            timestamp: new Date().toISOString(),
            type: 'ERROR',
            message: error.message,
            stack: error.stack
        });
    }

    // Salvar tudo em um arquivo JSON
    const output = {
        url: URL,
        capturedAt: new Date().toISOString(),
        totalRequests: requestCounter,
        traffic: trafficLog
    };

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2), 'utf-8');
    console.log(`💾 Dados salvos em: ${OUTPUT_FILE}`);
    console.log(`📊 Total de eventos capturados: ${trafficLog.length}`);

    // Também criar um arquivo de resumo legível
    const summary = trafficLog.map(item => {
        if (item.type === 'REQUEST') {
            return `[${item.id}] ${item.method} ${item.url}`;
        } else if (item.type === 'RESPONSE') {
            return `[${item.id}] ← ${item.status} ${item.url}`;
        } else if (item.type === 'COOKIES') {
            return `[${item.id}] Cookies ${item.stage}: ${item.cookies.length} cookies`;
        } else {
            return `[${item.id}] ${item.type}`;
        }
    }).join('\n');

    fs.writeFileSync('traffic-summary.txt', summary, 'utf-8');
    console.log(`📝 Resumo salvo em: traffic-summary.txt`);

    await browser.close();
    console.log('✨ Processo finalizado!');
}

// Executar
captureAllTraffic().catch(console.error);
