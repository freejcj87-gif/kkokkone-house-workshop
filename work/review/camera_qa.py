"""Exercise the editing camera, world-anchored scenery and the large sample room."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit
from playwright.sync_api import sync_playwright


def settle(page):
    page.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')


def check(browser, url, width, height, shots):
    with browser.new_context(viewport={'width':width,'height':height},has_touch=True,locale='ko-KR') as context:
        page=context.new_page()
        problems=[]
        page.on('pageerror',lambda error:problems.append(str(error)))
        page.goto(url)
        page.locator('[data-age="8"]').tap()
        page.wait_for_function("document.querySelector('#world-landscape').width===document.querySelector('#lot-canvas').width")
        page.wait_for_function("document.querySelector('#world-landscape').dataset.landscapeReady==='true'")
        settle(page)
        if shots:
            shots.mkdir(parents=True,exist_ok=True)
        initial=page.evaluate('2*(Studio.point(6,5).x-Studio.point(5,5).x)')
        assert initial >= 38
        page.wait_for_function("""()=>{const c=document.querySelector('#world-landscape'),g=c.getContext('2d');
            const region=g.getImageData(0,0,c.width,c.height).data;let diff=0;
            for(let i=0;i<region.length;i+=4*17)if(Math.abs(region[i]-169)>4)diff++;
            return diff>region.length/400;}""")
        if shots:
            page.screenshot(path=shots/f'{width}-entry.jpg',type='jpeg',quality=90)
        # Follow a patch of terrain through a real pointer drag. It must move exactly
        # as far as the part coordinates. A fixed picture or a different parallax fails.
        before=page.evaluate("""()=>{const a=Studio.point(5,5),c=document.querySelector('#world-landscape');
            const dx=Math.round(a.x),dy=Math.round(a.y),pixels=c.getContext('2d').getImageData(dx-30,dy-30,60,60).data;
            window.__meadowPatch=Array.from(pixels);return [dx,dy];}""")
        board=page.locator('#lot-canvas').bounding_box()
        px,py=board['x']+before[0],board['y']+before[1]
        page.mouse.move(px,py);page.mouse.down();page.mouse.move(px+46,py+22,steps=4);page.mouse.up()
        settle(page)
        delta=page.evaluate("""([x,y])=>{const a=Studio.point(5,5),c=document.querySelector('#world-landscape');
            const ix=Math.round(a.x),iy=Math.round(a.y),now=c.getContext('2d').getImageData(ix-30,iy-30,60,60).data;
            let diff=0;for(let i=0;i<now.length;i++)diff+=Math.abs(now[i]-window.__meadowPatch[i]);
            return [ix-x,iy-y,diff/now.length];}""",before)
        assert delta[:2]==[46,22] and delta[2]<2,delta
        # Wheel zoom stays under the pointer; this point is away from the pan limits.
        pos=page.evaluate('Studio.point(4,5)')
        page.mouse.move(board['x']+pos['x'],board['y']+pos['y']);page.mouse.wheel(0,-85)
        page.wait_for_function('Studio.view.zoom>1.03')
        settle(page)
        after=page.evaluate('Studio.point(4,5)')
        assert abs(after['x']-pos['x'])<1.5 and abs(after['y']-pos['y'])<1.5,(pos,after)
        if width==390:
            cdp=context.new_cdp_session(page)
            x,y=board['x']+after['x'],board['y']+after['y']
            def pinch(action,radius,offset):
                fingers=[] if action=='touchEnd' else [
                    {'x':x+offset+side*radius,'y':y+offset,'id':i,'radiusX':4,'radiusY':4}
                    for i,side in enumerate((-1,1),1)]
                cdp.send('Input.dispatchTouchEvent',{'type':action,'touchPoints':fingers})
            pinch('touchStart',22,0);pinch('touchMove',31,5);pinch('touchMove',42,11);pinch('touchEnd',0,0)
            settle(page)
            followed=page.evaluate('Studio.point(4,5)')
            assert abs(followed['x']-after['x']-11)<2 and abs(followed['y']-after['y']-11)<2,(followed,after)
        minus=page.locator('#zoom-out')
        for _ in range(12):
            if minus.is_disabled():break
            minus.tap();settle(page)
        assert minus.is_disabled()
        extent=page.evaluate("""()=>{const p=[[-.5,-.5],[23.5,-.5],[23.5,23.5],[-.5,23.5]].map(a=>Studio.point(...a,1)),
            c=document.querySelector('#lot-canvas'),b=document.querySelector('#world-landscape'),g=b.getContext('2d');
            const alpha=[[0,0],[b.width-1,0],[b.width-1,b.height-1],[0,b.height-1]].map(([x,y])=>g.getImageData(x,y,1,1).data[3]);
            return {w:c.clientWidth,h:c.clientHeight,points:p,zoom:Studio.view.zoom,alpha};}""")
        assert extent['zoom']<.65 and all(a==255 for a in extent['alpha']),extent
        assert all(4<p['x']<extent['w']-4 and 4<p['y']<extent['h']-4 for p in extent['points']),extent
        if shots:
            page.screenshot(path=shots/f'{width}-whole-lot.jpg',type='jpeg',quality=90)
        # At the smallest view a tap on the map brings the chosen tile within reach.
        page.locator('#plot-map-open').tap();page.locator('#map-home').tap();settle(page)
        assert page.evaluate('Studio.view.zoom')>=.99
        sample=urlunsplit(urlsplit(url)._replace(query='house=show'))
        page.goto(sample)
        page.locator('#floor-select').select_option('2')
        settle(page)
        room=page.evaluate("""()=>{const c=document.querySelector('#lot-canvas'),u=2*(Studio.point(1,0).x-Studio.point(0,0).x);
            const cells=s.studio.pieces.filter(p=>p.level===2&&Studio.parts[p.kind].layer==='floor').map(p=>Studio.point(p.x,p.z,2));
            return {w:c.clientWidth,h:c.clientHeight,left:Math.min(...cells.map(p=>p.x))-.5*u,right:Math.max(...cells.map(p=>p.x))+.5*u,
              top:Math.min(...cells.map(p=>p.y))-u*.8,bottom:Math.max(...cells.map(p=>p.y))+u*.45,count:cells.length};}""")
        assert room['count']>24 and room['left']>=0 and room['right']<=room['w'] and room['top']>=0 and room['bottom']<=room['h'],room
        if shots:
            page.wait_for_timeout(550)
            page.screenshot(path=shots/f'{width}-second-floor.jpg',type='jpeg',quality=90)
        assert not problems,problems
        print(f'PASS {width}x{height}, minimum {extent["zoom"]:.2f}, terrain displacement {delta[:2]}, patch difference {delta[2]:.2f}, floor 2 fits',flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('game')
    parser.add_argument('--shots',type=Path)
    args=parser.parse_args()
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome')
        url=args.game if args.game.startswith(('http://','https://')) else Path(args.game).resolve().as_uri()
        try:
            for size in ((390,844),(1440,830),(844,390)):
                check(browser,url,*size,args.shots)
        finally:
            browser.close()
