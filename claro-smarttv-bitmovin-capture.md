# Relatório Completo de Captura HTTP
## URL: https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/

**Data da Captura:** 23 de Dezembro de 2025, 16:14:38 GMT

---

## 1. CONEXÃO INICIAL E HANDSHAKE TLS

### Resolução DNS
```
Host: development.3ss.tv
IPv4: 85.9.62.216
Porta: 443
```

### TLS Handshake
```
Protocolo: TLSv1.2
Cipher Suite: ECDHE-RSA-AES256-GCM-SHA384
Curva: prime256v1
Chave: rsaEncryption
ALPN: http/1.1
```

### Certificado SSL
```
Subject: CN=*.3ss.tv
Emissor: C=US; O=DigiCert Inc; OU=www.digicert.com; CN=GeoTrust TLS RSA CA G1
Validade: 06/08/2025 até 30/08/2026
Níveis do Certificado:
  - Level 0: RSA (2048/112 Bits), sha256WithRSAEncryption
  - Level 1: RSA (2048/112 Bits), sha256WithRSAEncryption
  - Level 2: RSA (2048/112 Bits), sha256WithRSAEncryption
Status: SSL certificate verify ok
```

---

## 2. REQUISIÇÃO PRINCIPAL (HTML)

### Request
```http
GET /claro-smarttv/feature/CS-1408-only-bitmovin-player/ HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

### Response Headers
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:14:38 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "1090-6250fed165fce"
Accept-Ranges: bytes
Content-Length: 4240
Vary: Accept-Encoding
Content-Type: text/html
```

### Response Body (HTML Completo)
```html
<!doctype html><html lang="en"><head><style>@keyframes rotate{to{transform:rotate(1turn)}}#root:empty+.loader{display:flex}.loader{display:none;position:absolute;top:0;left:0;width:100vw;height:100vh;background-color:#000;justify-content:center;align-items:center}.loader img{width:5vw;height:5vw;animation:rotate 2s linear infinite}</style><meta charset="utf-8"/><link rel="icon" href="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/favicon.ico"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="theme-color" content="#000000"/><meta name="description" content="Web site created using create-react-app"/><link rel="apple-touch-icon" href="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/logo192.png"/><link rel="manifest" href="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/manifest.json"/><script type="text/javascript">window.__start_time__=Date.now()/1e3</script><title>Claro tv+</title><link href="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/css/common_app.6bbe9984.chunk.css" rel="stylesheet"></head><body><noscript>You need to enable JavaScript to run this app.</noscript><div id="root"></div><div class="loader"><img src="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/spinner.png" alt="Spinner"/></div><script>!function(e){function t(t){for(var n,a,i=t[0],c=t[1],l=t[2],f=0,p=[];f<i.length;f++)a=i[f],Object.prototype.hasOwnProperty.call(o,a)&&o[a]&&p.push(o[a][0]),o[a]=0;for(n in c)Object.prototype.hasOwnProperty.call(c,n)&&(e[n]=c[n]);for(s&&s(t);p.length;)p.shift()();return u.push.apply(u,l||[]),r()}function r(){for(var e,t=0;t<u.length;t++){for(var r=u[t],n=!0,i=1;i<r.length;i++){var c=r[i];0!==o[c]&&(n=!1)}n&&(u.splice(t--,1),e=a(a.s=r[0]))}return e}var n={},o={2:0},u=[];function a(t){if(n[t])return n[t].exports;var r=n[t]={i:t,l:!1,exports:{}};return e[t].call(r.exports,r,r.exports,a),r.l=!0,r.exports}a.e=function(e){var t=[],r=o[e];if(0!==r)if(r)t.push(r[2]);else{var n=new Promise((function(t,n){r=o[e]=[t,n]}));t.push(r[2]=n);var u,i=document.createElement("script");i.charset="utf-8",i.timeout=120,a.nc&&i.setAttribute("nonce",a.nc),i.src=function(e){return a.p+"static/js/"+({}[e]||e)+"."+{4:"6565e1e1"}[e]+".chunk.js"}(e);var c=new Error;u=function(t){i.onerror=i.onload=null,clearTimeout(l);var r=o[e];if(0!==r){if(r){var n=t&&("load"===t.type?"missing":t.type),u=t&&t.target&&t.target.src;c.message="Loading chunk "+e+" failed.\n("+n+": "+u+")",c.name="ChunkLoadError",c.type=n,c.request=u,r[1](c)}o[e]=void 0}};var l=setTimeout((function(){u({type:"timeout",target:i})}),12e4);i.onerror=i.onload=u,document.head.appendChild(i)}return Promise.all(t)},a.m=e,a.c=n,a.d=function(e,t,r){a.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},a.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},a.t=function(e,t){if(1&t&&(e=a(e)),8&t)return e;if(4&t&&"object"==typeof e&&e&&e.__esModule)return e;var r=Object.create(null);if(a.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var n in e)a.d(r,n,function(t){return e[t]}.bind(null,n));return r},a.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return a.d(t,"a",t),t},a.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},a.p="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/",a.oe=function(e){throw console.error(e),e};var i=this["webpackJsonp3ss-new"]=this["webpackJsonp3ss-new"]||[],c=i.push.bind(i);i.push=t,i=i.slice();for(var l=0;l<i.length;l++)t(i[l]);var s=c;r()}([])</script><script src="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/vendor_react.d487d4e0.chunk.js"></script><script src="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/common_app.1cbf92e3.chunk.js"></script><script src="https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/main.6a287f32.chunk.js"></script></body></html>
```

---

## 3. RECURSOS CSS

### 3.1 common_app.6bbe9984.chunk.css

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/css/common_app.6bbe9984.chunk.css`

**Request:**
```http
GET /claro-smarttv/feature/CS-1408-only-bitmovin-player/static/css/common_app.6bbe9984.chunk.css HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:14:51 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "1fc5e-6250fed16197e"
Accept-Ranges: bytes
Content-Length: 130142
Vary: Accept-Encoding
Content-Type: text/css
```

---

## 4. RECURSOS JAVASCRIPT

### 4.1 vendor_react.d487d4e0.chunk.js (React e dependências)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/vendor_react.d487d4e0.chunk.js`

**Request:**
```http
HEAD /claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/vendor_react.d487d4e0.chunk.js HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:15:02 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "22eb9-6250fed165fce"
Accept-Ranges: bytes
Content-Length: 143033
Vary: Accept-Encoding
Content-Type: application/javascript
```

### 4.2 common_app.1cbf92e3.chunk.js (Código principal da aplicação)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/common_app.1cbf92e3.chunk.js`

**Request:**
```http
HEAD /claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/common_app.1cbf92e3.chunk.js HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:15:04 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "3063dc-6250fed165fce"
Accept-Ranges: bytes
Content-Length: 3171292
Vary: Accept-Encoding
Content-Type: application/javascript
```

### 4.3 main.6a287f32.chunk.js (Chunk principal)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/main.6a287f32.chunk.js`

**Request:**
```http
HEAD /claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/main.6a287f32.chunk.js HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:15:05 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "6dcb-6250fed16197e"
Accept-Ranges: bytes
Content-Length: 28107
Vary: Accept-Encoding
Content-Type: application/javascript
```

### 4.4 Chunk Lazy-loaded 4.6565e1e1.chunk.js

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/4.6565e1e1.chunk.js`

**Request:**
```http
HEAD /claro-smarttv/feature/CS-1408-only-bitmovin-player/static/js/4.6565e1e1.chunk.js HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:16:44 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:29:52 GMT
ETag: "106b-6250fed165fce"
Accept-Ranges: bytes
Content-Length: 4203
Vary: Accept-Encoding
Content-Type: application/javascript
```

*Este chunk é carregado dinamicamente pelo Webpack quando necessário.*

---

## 5. MANIFEST E METADADOS

### 5.1 manifest.json (PWA Manifest)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/manifest.json`

**Request:**
```http
GET /claro-smarttv/feature/CS-1408-only-bitmovin-player/manifest.json HTTP/1.1
Host: development.3ss.tv
User-Agent: curl/8.5.0
Accept: */*
```

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:14:53 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:28:59 GMT
ETag: "1ec-6250fe9e8cefc"
Accept-Ranges: bytes
Content-Length: 492
Content-Type: application/json
```

**Response Body:**
```json
{
  "short_name": "React App",
  "name": "Create React App Sample",
  "icons": [
    {
      "src": "favicon.ico",
      "sizes": "64x64 32x32 24x24 16x16",
      "type": "image/x-icon"
    },
    {
      "src": "logo192.png",
      "type": "image/png",
      "sizes": "192x192"
    },
    {
      "src": "logo512.png",
      "type": "image/png",
      "sizes": "512x512"
    }
  ],
  "start_url": ".",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff"
}
```

---

## 6. RECURSOS DE IMAGEM

### 6.1 favicon.ico

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/favicon.ico`

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:14:54 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:28:59 GMT
ETag: "f1e-6250fe9e8cb14"
Accept-Ranges: bytes
Content-Length: 3870
Content-Type: image/vnd.microsoft.icon
```

### 6.2 spinner.png (Loader animation)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/spinner.png`

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:14:55 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:28:59 GMT
ETag: "9f0-6250fe9e8cefc"
Accept-Ranges: bytes
Content-Length: 2544
Content-Type: image/png
```

### 6.3 logo192.png (PWA Icon 192x192)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/logo192.png`

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:15:07 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:28:59 GMT
ETag: "14e3-6250fe9e8cb14"
Accept-Ranges: bytes
Content-Length: 5347
Content-Type: image/png
```

### 6.4 logo512.png (PWA Icon 512x512)

**URL:** `https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/logo512.png`

**Response Headers:**
```http
HTTP/1.1 200 OK
Date: Tue, 23 Dec 2025 16:15:08 GMT
Server: Apache/2.4.18 (Ubuntu)
Last-Modified: Tue, 22 Oct 2024 12:28:59 GMT
ETag: "25c0-6250fe9e8cb14"
Accept-Ranges: bytes
Content-Length: 9664
Content-Type: image/png
```

---

## 7. ORDEM DE CARREGAMENTO DOS RECURSOS

A ordem de carregamento típica baseada no HTML:

1. **HTML Principal** - `index.html` (4,240 bytes)
2. **CSS (head):**
   - `common_app.6bbe9984.chunk.css` (130,142 bytes)
3. **Favicon** - `favicon.ico` (3,870 bytes)
4. **PWA Manifest** - `manifest.json` (492 bytes)
5. **Spinner (loader visível)** - `spinner.png` (2,544 bytes)
6. **JavaScript (body, em ordem):**
   - Webpack Runtime (inline no HTML)
   - `vendor_react.d487d4e0.chunk.js` (143,033 bytes) - React core
   - `common_app.1cbf92e3.chunk.js` (3,171,292 bytes) - App bundle principal
   - `main.6a287f32.chunk.js` (28,107 bytes) - Entry point
7. **Lazy chunks (sob demanda):**
   - `4.6565e1e1.chunk.js` (carregado dinamicamente)

---

## 8. INFORMAÇÕES DO SERVIDOR

```
Servidor: Apache/2.4.18 (Ubuntu)
Protocolo HTTP: HTTP/1.1
Suporte a Ranges: Sim (Accept-Ranges: bytes)
Compressão: Disponível (Vary: Accept-Encoding)
```

---

## 9. COOKIES

**Nenhum cookie foi enviado ou recebido pelo servidor.**

O servidor não define cookies na resposta (sem cabeçalho `Set-Cookie`).

---

## 10. RESUMO DE TAMANHOS DOS RECURSOS

| Recurso | Tamanho (bytes) | Tipo |
|---------|-----------------|------|
| index.html | 4,240 | text/html |
| common_app.css | 130,142 | text/css |
| vendor_react.js | 143,033 | application/javascript |
| common_app.js | 3,171,292 | application/javascript |
| main.js | 28,107 | application/javascript |
| 4.chunk.js (lazy) | 4,203 | application/javascript |
| manifest.json | 492 | application/json |
| favicon.ico | 3,870 | image/vnd.microsoft.icon |
| spinner.png | 2,544 | image/png |
| logo192.png | 5,347 | image/png |
| logo512.png | 9,664 | image/png |

**Total aproximado: ~3.5 MB**

---

## 11. TECNOLOGIAS IDENTIFICADAS

- **Framework:** React (Create React App)
- **Bundler:** Webpack (com code splitting)
- **Player de Vídeo:** Bitmovin (baseado no nome da feature)
- **PWA:** Configurado com manifest.json
- **Deploy:** Apache 2.4.18 no Ubuntu
- **SSL:** DigiCert/GeoTrust com certificado wildcard *.3ss.tv

---

## 12. VARIÁVEIS JAVASCRIPT GLOBAIS

Do HTML inline:
```javascript
window.__start_time__ = Date.now() / 1e3  // Timestamp de início para métricas
```

Webpack public path:
```javascript
a.p = "https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/"
```

Webpack JSON namespace:
```javascript
this["webpackJsonp3ss-new"]
```

---

*Relatório gerado automaticamente em 23/12/2025*
