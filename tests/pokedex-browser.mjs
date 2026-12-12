import assert from "node:assert/strict";
import { chromium } from "playwright";
import { spawn } from "node:child_process";

const server=spawn("npm",["run","preview","--","--host","127.0.0.1","--port","4321"],{stdio:"inherit",detached:true});
const base="http://127.0.0.1:4321/grimorio/ramo/CC3102/cards/";
let browser;
try{
  let ready=false;
  for(let i=0;i<60;i++){
    try{if((await fetch(base)).ok){ready=true;break}}catch{}
    await new Promise(resolve=>setTimeout(resolve,500));
  }
  assert.ok(ready,"Astro preview no disponible");
  browser=await chromium.launch({headless:true});
  for(const width of [1280,390]){
    const page=await browser.newPage({viewport:{width,height:900}});
    for(const slug of ["八十二","七十六","九十七","一百四十九"]){
      const url=base+encodeURIComponent(slug)+"/";
      const res=await page.goto(url);
      assert.ok(res?.ok(),url);
      await page.locator("[data-kc-open-all]").click();
      await page.locator(".kc-recap-v2 > summary").click();
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      });
      const issues=await page.evaluate(()=>{
        const errors=[];
        for(const math of document.querySelectorAll(".kc-math")){
          if(!math.getClientRects().length)continue;
          const style=getComputedStyle(math);
          if(style.overflowX!=="visible"||style.overflowY!=="visible")errors.push("scroll: "+math.textContent?.slice(0,100));
          const parent=math.closest(".kc-prose,.kc-source");
          if(!parent)continue;
          const p=parent.getBoundingClientRect(), ps=getComputedStyle(parent);
          const left=p.left+parseFloat(ps.borderLeftWidth)+parseFloat(ps.paddingLeft);
          const right=p.right-parseFloat(ps.borderRightWidth)-parseFloat(ps.paddingRight);
          const boxes=math.classList.contains("kc-math-display")
            ? [math.querySelector(".katex")]
            : [...math.querySelectorAll(".katex-html > .base")];
          for(const box of boxes){if(!box)continue;const r=box.getBoundingClientRect();if(r.width>0&&(r.left<left-4||r.right>right+4))errors.push("desborde: "+math.textContent?.slice(0,100));}
        }
        return errors;
      });
      assert.deepEqual(issues,[],width+"px "+slug);
      console.log("OK",width+"px",slug);
      await page.locator("[data-kc-close-all]").click();
      assert.equal(await page.locator("[data-kc-layer][open]").count(),0);
    }
    await page.close();
  }
}finally{
  if(browser)await browser.close();
  try{process.kill(-server.pid,"SIGTERM")}catch{}
}
