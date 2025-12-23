#!/usr/bin/env python3
"""
Script de Captura Automatizada - Claro Smart TV
Captura todas as requisições, responses, headers e cookies de forma ordenada
"""

import requests
import json
import re
from urllib.parse import urljoin
from datetime import datetime
from typing import List, Dict, Any
import time

class NetworkCapture:
    def __init__(self, base_url: str):
        self.base_url = base_url
        self.session = requests.Session()
        self.captured_requests = []
        self.user_agent = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        
    def capture_request(self, url: str, referer: str = None) -> Dict[str, Any]:
        """Captura uma requisição HTTP completa com todos os detalhes"""
        headers = {
            "User-Agent": self.user_agent,
            "Accept": "*/*",
            "Accept-Encoding": "gzip, deflate, br",
        }
        
        if referer:
            headers["Referer"] = referer
            
        start_time = time.time()
        response = self.session.get(url, headers=headers, allow_redirects=True)
        elapsed_time = time.time() - start_time
        
        capture_data = {
            "timestamp": datetime.now().isoformat(),
            "request": {
                "method": "GET",
                "url": url,
                "headers": dict(headers)
            },
            "response": {
                "status_code": response.status_code,
                "status_text": response.reason,
                "headers": dict(response.headers),
                "size": len(response.content),
                "elapsed_ms": int(elapsed_time * 1000)
            },
            "cookies": {
                "sent": dict(self.session.cookies),
                "received": dict(response.cookies)
            }
        }
        
        # Captura corpo da resposta para tipos específicos
        content_type = response.headers.get("Content-Type", "")
        if "json" in content_type or "manifest" in url:
            try:
                capture_data["response"]["body"] = response.json()
            except:
                capture_data["response"]["body"] = response.text
        elif "text/html" in content_type:
            capture_data["response"]["body"] = response.text
        
        self.captured_requests.append(capture_data)
        return capture_data
    
    def extract_resources_from_html(self, html: str) -> List[str]:
        """Extrai URLs de recursos do HTML"""
        resources = []
        
        # CSS files
        css_pattern = r'href=["\']([^"\']+\.css[^"\']*)["\']'
        resources.extend(re.findall(css_pattern, html))
        
        # JavaScript files
        js_pattern = r'src=["\']([^"\']+\.js[^"\']*)["\']'
        resources.extend(re.findall(js_pattern, html))
        
        # Images
        img_pattern = r'(?:src|href)=["\']([^"\']+\.(?:png|jpg|jpeg|gif|ico|svg|webp)[^"\']*)["\']'
        resources.extend(re.findall(img_pattern, html))
        
        # Manifest
        manifest_pattern = r'href=["\']([^"\']+manifest\.json[^"\']*)["\']'
        resources.extend(re.findall(manifest_pattern, html))
        
        return resources
    
    def capture_full_page(self):
        """Captura a página completa e todos os seus recursos"""
        print(f"🌐 Iniciando captura de: {self.base_url}")
        print("="*80)
        
        # 1. Captura página principal
        print("\n1️⃣  Capturando página HTML principal...")
        main_page = self.capture_request(self.base_url)
        html_content = main_page["response"].get("body", "")
        
        print(f"   ✓ Status: {main_page['response']['status_code']}")
        print(f"   ✓ Tamanho: {main_page['response']['size']} bytes")
        print(f"   ✓ Tempo: {main_page['response']['elapsed_ms']} ms")
        
        # 2. Extrai recursos do HTML
        print("\n2️⃣  Extraindo recursos do HTML...")
        resources = self.extract_resources_from_html(html_content)
        print(f"   ✓ Encontrados {len(resources)} recursos")
        
        # 3. Captura cada recurso
        print("\n3️⃣  Capturando recursos:")
        for idx, resource in enumerate(resources, start=2):
            full_url = urljoin(self.base_url, resource)
            resource_name = resource.split('/')[-1]
            print(f"\n   {idx}. {resource_name}")
            
            try:
                resource_data = self.capture_request(full_url, referer=self.base_url)
                print(f"      ✓ Status: {resource_data['response']['status_code']}")
                print(f"      ✓ Tamanho: {resource_data['response']['size']} bytes")
                print(f"      ✓ Tipo: {resource_data['response']['headers'].get('Content-Type', 'unknown')}")
            except Exception as e:
                print(f"      ✗ Erro: {str(e)}")
        
        # 4. Identifica chunks dinâmicos do Webpack
        print("\n4️⃣  Procurando chunks JavaScript dinâmicos...")
        chunk_pattern = r'"(\d+)":"([a-f0-9]+)"'
        chunks_found = re.findall(chunk_pattern, html_content)
        
        if chunks_found:
            print(f"   ✓ Encontrados {len(chunks_found)} chunks dinâmicos")
            for chunk_id, chunk_hash in chunks_found:
                chunk_url = urljoin(
                    self.base_url, 
                    f"static/js/{chunk_id}.{chunk_hash}.chunk.js"
                )
                print(f"\n   Chunk {chunk_id}: {chunk_hash}")
                try:
                    chunk_data = self.capture_request(chunk_url, referer=self.base_url)
                    print(f"      ✓ Capturado: {chunk_data['response']['size']} bytes")
                except Exception as e:
                    print(f"      ✗ Erro: {str(e)}")
        
        print("\n" + "="*80)
        print(f"✅ Captura completa! Total de requisições: {len(self.captured_requests)}")
        
    def save_to_json(self, filename: str = "capture_data.json"):
        """Salva os dados capturados em JSON"""
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump({
                "capture_date": datetime.now().isoformat(),
                "base_url": self.base_url,
                "total_requests": len(self.captured_requests),
                "requests": self.captured_requests
            }, f, indent=2, ensure_ascii=False)
        print(f"💾 Dados salvos em: {filename}")
    
    def generate_markdown_report(self, filename: str = "capture_report.md"):
        """Gera relatório em Markdown"""
        report = [
            "# Relatório de Captura de Rede\n",
            f"**URL Base**: {self.base_url}  ",
            f"**Data**: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}  ",
            f"**Total de Requisições**: {len(self.captured_requests)}  \n",
            "---\n"
        ]
        
        for idx, req in enumerate(self.captured_requests, start=1):
            report.append(f"\n## {idx}. {req['request']['url'].split('/')[-1]}\n")
            report.append(f"**URL**: `{req['request']['url']}`  ")
            report.append(f"**Status**: {req['response']['status_code']} {req['response']['status_text']}  ")
            report.append(f"**Tamanho**: {req['response']['size']:,} bytes  ")
            report.append(f"**Tempo**: {req['response']['elapsed_ms']} ms  ")
            report.append(f"**Content-Type**: {req['response']['headers'].get('Content-Type', 'N/A')}  \n")
            
            # Headers de request
            report.append("\n### Request Headers\n```\n")
            for key, value in req['request']['headers'].items():
                report.append(f"{key}: {value}\n")
            report.append("```\n")
            
            # Headers de response
            report.append("\n### Response Headers\n```\n")
            for key, value in req['response']['headers'].items():
                report.append(f"{key}: {value}\n")
            report.append("```\n")
            
            # Cookies
            if req['cookies']['sent'] or req['cookies']['received']:
                report.append("\n### Cookies\n")
                if req['cookies']['sent']:
                    report.append(f"**Enviados**: {req['cookies']['sent']}  \n")
                if req['cookies']['received']:
                    report.append(f"**Recebidos**: {req['cookies']['received']}  \n")
            
            report.append("\n---\n")
        
        with open(filename, 'w', encoding='utf-8') as f:
            f.writelines(report)
        print(f"📄 Relatório gerado: {filename}")
    
    def print_summary(self):
        """Imprime resumo da captura"""
        print("\n" + "="*80)
        print("📊 RESUMO DA CAPTURA")
        print("="*80)
        
        total_size = sum(req['response']['size'] for req in self.captured_requests)
        total_time = sum(req['response']['elapsed_ms'] for req in self.captured_requests)
        
        print(f"Total de Requisições: {len(self.captured_requests)}")
        print(f"Tamanho Total: {total_size:,} bytes ({total_size/1024/1024:.2f} MB)")
        print(f"Tempo Total: {total_time} ms ({total_time/1000:.2f} s)")
        
        # Cookies
        all_cookies = set()
        for req in self.captured_requests:
            all_cookies.update(req['cookies']['sent'].keys())
            all_cookies.update(req['cookies']['received'].keys())
        
        print(f"Cookies Únicos: {len(all_cookies)}")
        if all_cookies:
            print(f"Lista de Cookies: {', '.join(all_cookies)}")
        else:
            print("⚠️  Nenhum cookie foi detectado")
        
        # Status codes
        status_codes = {}
        for req in self.captured_requests:
            code = req['response']['status_code']
            status_codes[code] = status_codes.get(code, 0) + 1
        
        print("\nStatus Codes:")
        for code, count in sorted(status_codes.items()):
            print(f"  {code}: {count} requisições")
        
        print("="*80)


def main():
    """Função principal"""
    url = "https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/"
    
    capture = NetworkCapture(url)
    
    # Realiza a captura completa
    capture.capture_full_page()
    
    # Imprime resumo
    capture.print_summary()
    
    # Salva resultados
    capture.save_to_json("capture_data.json")
    capture.generate_markdown_report("capture_report.md")
    
    print("\n✅ Captura concluída com sucesso!")


if __name__ == "__main__":
    main()
