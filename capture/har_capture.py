import asyncio
import json
from pathlib import Path

from playwright.async_api import async_playwright


URL = "https://development.3ss.tv/claro-smarttv/feature/CS-1408-only-bitmovin-player/"


async def main() -> None:
    out_dir = Path("/workspace/capture/playwright")
    out_dir.mkdir(parents=True, exist_ok=True)

    har_path = out_dir / "network.har"
    storage_path = out_dir / "storage_state.json"
    cookies_path = out_dir / "cookies.json"
    screenshot_path = out_dir / "final.png"
    console_path = out_dir / "console.txt"
    page_errors_path = out_dir / "page_errors.txt"

    console_lines: list[str] = []
    page_error_lines: list[str] = []

    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=[
                "--disable-dev-shm-usage",
                "--no-sandbox",
            ],
        )

        context = await browser.new_context(
            record_har_path=str(har_path),
            record_har_content="embed",
            viewport={"width": 1280, "height": 720},
        )
        page = await context.new_page()

        page.on("console", lambda msg: console_lines.append(f"{msg.type}: {msg.text}"))
        page.on("pageerror", lambda exc: page_error_lines.append(str(exc)))

        await page.goto(URL, wait_until="domcontentloaded", timeout=120_000)

        # Tenta esperar o app "assentar" (SPA pode continuar fazendo polls).
        try:
            await page.wait_for_load_state("networkidle", timeout=60_000)
        except Exception:
            pass

        # Dá um tempo extra para chamadas assíncronas pós-mount.
        await page.wait_for_timeout(15_000)

        try:
            await page.screenshot(path=str(screenshot_path), full_page=True)
        except Exception:
            pass

        await context.storage_state(path=str(storage_path))
        cookies = await context.cookies()
        cookies_path.write_text(json.dumps(cookies, indent=2, ensure_ascii=False) + "\n")

        if console_lines:
            console_path.write_text("\n".join(console_lines) + "\n")
        if page_error_lines:
            page_errors_path.write_text("\n".join(page_error_lines) + "\n")

        await context.close()
        await browser.close()


if __name__ == "__main__":
    asyncio.run(main())

