# 📡 Captura Completa de Tráfego HTTP/HTTPS

Este diretório contém uma captura completa de todo o tráfego HTTP/HTTPS da página:
**https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/**

## 📁 Arquivos Gerados

### `captured-traffic.json` (3.5 MB)
Arquivo JSON completo contendo **TODOS** os dados capturados em ordem cronológica:
- ✅ Todas as requisições HTTP (GET, POST, DELETE, OPTIONS, etc.)
- ✅ Todas as respostas HTTP com status codes
- ✅ Headers completos de requisições e respostas
- ✅ Corpos de requisições (POST data)
- ✅ Corpos de respostas (HTML, JSON, JavaScript, CSS, etc.)
- ✅ Cookies antes e depois da navegação
- ✅ LocalStorage e SessionStorage
- ✅ Timestamps precisos de cada evento
- ✅ Tipo de recurso (script, stylesheet, image, xhr, etc.)

### `traffic-summary.txt` (15 KB)
Resumo legível de todas as requisições e respostas em ordem cronológica.

## 📊 Estatísticas da Captura

- **Total de requisições**: 26
- **Total de respostas**: 25
- **Total de eventos capturados**: 55
- **Cookies antes da navegação**: 0
- **Cookies depois da navegação**: 11
- **Tamanho total dos dados**: ~3.5 MB

## 🔍 O que foi capturado

### Requisições HTTP
1. Página principal (HTML)
2. Arquivos CSS (common_app.6bbe9984.chunk.css)
3. Arquivos JavaScript (vendor_react, common_app, main)
4. Imagens (spinner.png, favicon.ico, logo192.png)
5. Manifest.json
6. Requisições de API:
   - `POST /api/auth/login` (autenticação)
   - `OPTIONS /api/auth/login` (CORS preflight)
   - `DELETE /api/entitlement/playback`
   - `POST /api/entitlement/playback`
   - `GET manifest.mpd` (Bitmovin player)
7. Requisições do Bitmovin Player:
   - `POST /licensing` (analytics-ingress-global.bitmovin.com)
   - `POST /licensing` (licensing.bitmovin.com)
   - `POST /analytics` (analytics-ingress-global.bitmovin.com)
8. Imagens SVG inline (data:image/svg+xml...)

### Dados Capturados para Cada Requisição
- ✅ Método HTTP (GET, POST, DELETE, OPTIONS)
- ✅ URL completa
- ✅ Headers completos (incluindo User-Agent, Referer, Authorization, Cookies, etc.)
- ✅ POST Data (quando aplicável)
- ✅ Tipo de recurso (script, stylesheet, image, xhr, document, etc.)
- ✅ Frame de origem
- ✅ Se é requisição de navegação

### Dados Capturados para Cada Resposta
- ✅ Status code HTTP (200, 204, etc.)
- ✅ Status text
- ✅ Headers completos (incluindo Set-Cookie, Content-Type, etc.)
- ✅ Corpo da resposta (texto completo para HTML, JSON, JavaScript, CSS)
- ✅ Corpo em Base64 (para imagens, vídeos, binários)
- ✅ Se veio do cache
- ✅ Se veio de Service Worker

### Cookies
- ✅ Cookies antes da navegação (0 cookies)
- ✅ Cookies depois da navegação (11 cookies)
- ✅ Nome, valor, domínio, path, expires, httpOnly, secure, sameSite para cada cookie

### Armazenamento Local
- ✅ LocalStorage (capturado após navegação)
- ✅ SessionStorage (capturado após navegação)

## 🚀 Como Usar

### Visualizar Resumo
```bash
node view-capture.js
```

### Analisar JSON Completo
```bash
# Usando Python
python3 -c "import json; data = json.load(open('captured-traffic.json')); print(json.dumps(data, indent=2))"

# Ou usando jq (se instalado)
jq '.' captured-traffic.json | less
```

### Buscar Requisições Específicas
```bash
# Buscar todas as requisições POST
jq '.traffic[] | select(.type == "REQUEST" and .method == "POST")' captured-traffic.json

# Buscar todas as respostas com status 200
jq '.traffic[] | select(.type == "RESPONSE" and .status == 200)' captured-traffic.json

# Buscar cookies específicos
jq '.traffic[] | select(.type == "COOKIES") | .cookies[] | select(.name == "nome_do_cookie")' captured-traffic.json
```

## 📝 Estrutura do JSON

```json
{
  "url": "https://development.3ss.tv/...",
  "capturedAt": "2025-12-23T16:20:06.803Z",
  "totalRequests": 26,
  "traffic": [
    {
      "id": 1,
      "timestamp": "2025-12-23T16:20:06.803Z",
      "type": "REQUEST",
      "method": "GET",
      "url": "...",
      "headers": {...},
      "postData": "...",
      "resourceType": "document",
      ...
    },
    {
      "id": 1,
      "timestamp": "2025-12-23T16:20:06.850Z",
      "type": "RESPONSE",
      "url": "...",
      "status": 200,
      "headers": {...},
      "bodyText": "...",
      ...
    },
    ...
  ]
}
```

## ⚠️ Notas Importantes

1. **Ordem Cronológica**: Todos os eventos estão na ordem exata em que ocorreram, preservando a sequência de requisições e respostas.

2. **Dados Sensíveis**: O arquivo pode conter dados sensíveis como tokens de autenticação, cookies de sessão, etc. Mantenha-o seguro.

3. **Tamanho**: O arquivo JSON tem 3.5 MB porque inclui os corpos completos de todas as respostas (HTML, JavaScript, CSS, etc.).

4. **Completude**: Esta captura inclui **TUDO**:
   - ✅ Requisições iniciais da página
   - ✅ Requisições assíncronas (AJAX/Fetch)
   - ✅ Requisições do Bitmovin Player
   - ✅ Requisições de API
   - ✅ Cookies antes e depois
   - ✅ LocalStorage e SessionStorage
   - ✅ Headers completos
   - ✅ Bodies completos

## 🔧 Scripts Disponíveis

- `capture-traffic.js`: Script principal que realiza a captura
- `view-capture.js`: Script para visualizar um resumo dos dados capturados
- `package.json`: Dependências do projeto (Puppeteer)

## 📦 Dependências

- Node.js
- Puppeteer (instalado via `npm install`)

## 🎯 Próximos Passos

Para reproduzir o tráfego capturado, você pode:
1. Usar os dados do JSON para fazer requisições HTTP manualmente
2. Usar ferramentas como Postman ou curl com os headers e cookies capturados
3. Analisar o comportamento da aplicação baseado na sequência de requisições
4. Usar os dados para testes automatizados ou debugging

---

**Captura realizada em**: 2025-12-23T16:20:06.803Z
**Ferramenta**: Puppeteer (Headless Chrome)
**Status**: ✅ Completa - Nada foi deixado de fora!
