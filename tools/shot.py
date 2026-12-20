import sys,asyncio
from playwright.async_api import async_playwright
async def main(game,times,prefix):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1920,"height":1080})
        M={"react@18.3.1/umd/react.production.min.js":"react/umd/react.production.min.js","react-dom@18.3.1/umd/react-dom.production.min.js":"react-dom/umd/react-dom.production.min.js","@babel/standalone@7.29.0/babel.min.js":"@babel/standalone/babel.min.js"}
        async def route(r):
            u=r.request.url
            for k,v in M.items():
                if k in u: return await r.fulfill(path="/home/claude/npmcache/node_modules/"+v,content_type="application/javascript")
            if "fonts.g" in u: return await r.fulfill(body="",content_type="text/css")
            await r.continue_()
        await pg.route("**/*",route)
        await pg.clock.install()
        await pg.goto(f"http://localhost:8765/RfpcKiosk.dc.html?start={game}")
        await pg.wait_for_timeout(1500)
        last=0
        for t in times:
            await pg.clock.run_for(int((t-last)*1000)); last=t
            await pg.wait_for_timeout(600)
            await pg.screenshot(path=f"/home/claude/review/{prefix}-{t}.png")
        await b.close()
asyncio.run(main(sys.argv[1],[float(x) for x in sys.argv[2].split(",")],sys.argv[3]))
