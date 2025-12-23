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

  await page.setRequestInterception(true);

  // Variável para guardar a URL correta do manifesto vinda do entitlement
  let correctManifestUrl = null;

  const logs = [];

  page.on('request', async request => {
    const url = request.url();
    
    if (url.includes('manifest.mpd') && url.includes('getcdn.nowonline.com.br')) {
      console.log(`[PROXY] Interceptando request para: ${url}`);
      console.log(`[PROXY] URL correta conhecida: ${correctManifestUrl || 'Ainda não obtida'}`);

      // Tenta usar a URL correta se tivermos ela, senão tenta a original
      const targetUrl = (correctManifestUrl && !url.includes('dsc4')) ? correctManifestUrl : url;
      
      console.log(`[PROXY] Buscando em: ${targetUrl}`);

      try {
        const headers = {
            ...request.headers(),
            'host': undefined
        };

        const response = await fetch(targetUrl, {
            method: request.method(),
            headers: headers
        });

        if (!response.ok) {
             throw new Error(`Status ${response.status}`);
        }

        const textBody = await response.text();
        console.log(`[PROXY] Sucesso! Obtidos ${textBody.length} bytes.`);
        
        logs.push({
            requestedUrl: url,
            fetchedUrl: targetUrl,
            status: response.status,
            bodySnippet: textBody.substring(0, 500)
        });

        request.respond({
            status: 200,
            contentType: 'application/dash+xml',
            headers: { 'Access-Control-Allow-Origin': '*' },
            body: textBody
        });

      } catch (err) {
        console.error(`[PROXY] Falha no fetch: ${err.message}`);
        // Se falhar e a gente tiver a URL correta e ainda não tentamos ela (caso edge), tenta fallback
        // Mas aqui assumimos que já tentamos a melhor.
        request.abort();
      }
    } else {
      request.continue();
    }
  });

  page.on('response', async response => {
      const url = response.url();
      if (url.includes('api/entitlement/playback')) {
          try {
              const json = await response.json();
              if (json.data && json.data.manifest) {
                  correctManifestUrl = json.data.manifest;
                  console.log(`[INFO] URL de manifesto detectada no entitlement: ${correctManifestUrl}`);
              }
          } catch (e) {}
      }
  });

  console.log('Navegando...');
  try {
    await page.goto('https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/', {
      waitUntil: 'networkidle0',
      timeout: 60000
    });
  } catch (e) {
    console.log('Navegação finalizada.');
  }

  const result = { logs };
  fs.writeFileSync('dynamic_capture_v2.json', JSON.stringify(result, null, 2));
  console.log('Finalizado.');

  await browser.close();
})();
