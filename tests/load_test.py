import asyncio, aiohttp, time

URLS = [
    "http://127.0.0.1:8000/gallery",
    "http://127.0.0.1:8000/menu",
    "http://127.0.0.1:8000/services",
    "http://127.0.0.1:8000/portfolio"
]

async def fetch(session, url):
    async with session.get(url) as resp:
        await resp.text()
        print(f"{url} -> {resp.status}")

async def main():
    async with aiohttp.ClientSession() as session:
        tasks = [fetch(session, u) for u in URLS * 50]
        start = time.time()
        await asyncio.gather(*tasks)
        print("Elapsed:", time.time() - start)

asyncio.run(main())

