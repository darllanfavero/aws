const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });

  // Habilita interceptação
  await page.setRequestInterception(true);

  const logs = [];

  page.on('request', async request => {
    const url = request.url();
    
    // Intercepta requisições para o manifesto no domínio CDN
    if (url.includes('manifest.mpd') && url.includes('getcdn.nowonline.com.br')) {
      console.log(`[PROXY] Interceptando request para: ${url}`);
      console.log(`[PROXY] Tentando buscar conteúdo diretamente da URL...`);

      try {
        // Faz o fetch real no Node.js (fora do navegador)
        // Copiando headers importantes para manter autenticação/sessão se necessário
        const headers = {
            ...request.headers(),
            'host': undefined, // fetch calcula o host
            'accept-encoding': undefined // deixa o fetch lidar com compressão
        };

        const response = await fetch(url, {
            method: request.method(),
            headers: headers
        });

        const textBody = await response.text();
        console.log(`[PROXY] Sucesso! Obtidos ${textBody.length} bytes da URL.`);
        
        // Armazena log para o usuário ver
        logs.push({
            url: url,
            status: response.status,
            source: 'dynamic_fetch',
            bodySnippet: textBody.substring(0, 500) // Primeiros 500 chars
        });

        // Responde ao navegador com o conteúdo real obtido
        request.respond({
            status: response.status,
            contentType: response.headers.get('content-type') || 'application/dash+xml',
            headers: {
                'Access-Control-Allow-Origin': '*', // Garante que não tenha erro de CORS no player
            },
            body: textBody
        });

      } catch (err) {
        console.error(`[PROXY] Erro ao buscar URL: ${err.message}`);
        request.abort();
      }
    } else {
      request.continue();
    }
  });

  // Monitoramento passivo de responses para debug
  page.on('response', async response => {
      const url = response.url();
      if (url.includes('api/entitlement/playback')) {
          try {
              const json = await response.json();
              if (json.data && json.data.manifest) {
                  console.log(`[INFO] Entitlement retornou URL de manifesto: ${json.data.manifest}`);
              }
          } catch (e) {}
      }
  });

  console.log('Navegando para a página...');
  try {
    await page.goto('https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/', {
      waitUntil: 'networkidle0',
      timeout: 60000
    });
  } catch (e) {
    console.log('Navegação finalizada (pode ter ocorrido timeout, continuando...)');
  }

  const result = {
    captured_manifests: logs
  };

  fs.writeFileSync('dynamic_capture.json', JSON.stringify(result, null, 2));
  console.log('Captura finalizada. Resultados salvos em dynamic_capture.json');

  await browser.close();
})();
