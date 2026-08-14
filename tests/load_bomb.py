import asyncio, aiohttp

URL = "https://yourdomain.com/gallery"

async def hit(session):
    async with session.get(URL) as r:
        await r.text()

async def main():
    async with aiohttp.ClientSession() as session:
        tasks = [hit(session) for _ in range(2000)]
        await asyncio.gather(*tasks)

asyncio.run(main())
