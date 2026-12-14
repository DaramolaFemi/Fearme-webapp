import { chromium } from "playwright";
import { execFileSync } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
const temp = "/tmp/fearme-showcase";
await rm(temp, { recursive: true, force: true });
await mkdir(temp, { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox"] });
const union = "https://union-barbershop-iota.vercel.app/";
const snippz = "https://snippz-barbershop.vercel.app/";
async function open(url, viewport, mobile = false) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await context.newPage();
  const res = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  if (!res?.ok()) throw new Error(url + " returned " + res?.status());
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3000);
  return { context, page };
}
async function snap(page, path) {
  await page.screenshot({ path, type: "jpeg", quality: 92, animations: "allow" });
}
function ff(args) { execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...args], { stdio: "inherit" }); }
try {
  const u = await open(union, { width: 1440, height: 900 });
  await u.page.locator("main").waitFor();
  if (!(await u.page.locator("body").innerText()).includes("UNION")) throw new Error("Union content missing");
  await snap(u.page, join(temp, "union-hero.jpg"));
  ff(["-i", join(temp, "union-hero.jpg"), "-c:v", "libwebp", "-quality", "86", "public/Images/case-studies/union-after-hero.webp"]);
  await u.page.locator("#reviews").scrollIntoViewIfNeeded();
  await u.page.waitForTimeout(1600);
  await snap(u.page, join(temp, "union-reviews.jpg"));
  ff(["-i", join(temp, "union-reviews.jpg"), "-c:v", "libwebp", "-quality", "85", "public/Images/case-studies/union-review-motion.webp"]);
  await u.context.close();
  const [d, m] = await Promise.all([open(snippz, { width: 1280, height: 800 }), open(snippz, { width: 390, height: 844 }, true)]);
  if (!(await d.page.locator("body").innerText()).includes("Two shops")) throw new Error("Snippz latest content missing");
  await snap(d.page, join(temp, "snippz-desktop.jpg"));
  await snap(m.page, join(temp, "snippz-mobile.jpg"));
  const keyframes = [{ t:0, id:null }, { t:2.5, id:null }, { t:5.0, id:"locations" }, { t:7.0, id:"locations" }, { t:10, id:"services" }, { t:12, id:"services" }, { t:15, id:"work" }, { t:17, id:"work" }, { t:20, id:"people" }, { t:22, id:"people" }, { t:24, id:"reviews" }];
  // Capture a deterministic 24s sequence at 15 fps. Actual website content,
  // device viewports, and browser scroll positions are retained.
  const fps=15, total=24*fps;
  const targets = await Promise.all([d,m].map(({page})=>page.evaluate((keys)=>keys.map(({t,id})=>({t,y:id?Math.max(0,document.getElementById(id).getBoundingClientRect().top+scrollY-20):0})),keyframes)));
  const at = (points,t) => {let i=points.findIndex(p=>p.t>=t); if(i<=0)return points[0].y;const a=points[i-1],b=points[i];let x=(t-a.t)/(b.t-a.t);x=x*x*(3-2*x);return a.y+(b.y-a.y)*x;};
  // Screenshots are generated in parallel across the two viewports.
  for (let i=0;i<total;i++) {
    const t=i/fps;
    await Promise.all([d,m].map(async ({page},j)=>{
      await page.evaluate(y=>window.scrollTo({top:y,behavior:"instant"}), at(targets[j],t));
      await page.screenshot({path:join(temp,(j===0?"d":"m")+String(i).padStart(4,"0")+".jpg"),type:"jpeg",quality:79,timeout:30000});
    }));
  }
  await Promise.all([d.context.close(),m.context.close()]);
  // Match the portfolio's 16:9 media plate: full desktop + full mobile.
  const filter="[0:v]scale=960:600:force_original_aspect_ratio=decrease,pad=980:720:10:60:color=0x18191b,setsar=1[d];[1:v]scale=304:658:force_original_aspect_ratio=decrease,pad=300:720:(ow-iw)/2:(oh-ih)/2:color=0x18191b,setsar=1[m];[d][m]hstack=inputs=2[v]";
  // 390x844 scales to 300x649, preserving the entire mobile screen.
  const layout=filter.replace("scale=304:658","scale=300:650");
  ff(["-framerate",String(fps),"-i",join(temp,"d%04d.jpg"),"-framerate",String(fps),"-i",join(temp,"m%04d.jpg"),"-filter_complex",layout,"-map","[v]","-r","30","-t","24","-c:v","libx264","-preset","fast","-crf","23","-pix_fmt","yuv420p","-movflags","+faststart","public/Video/snippz-feature-loop.mp4"]);
  ff(["-i","public/Video/snippz-feature-loop.mp4","-frames:v","1","-c:v","libwebp","-quality","85","public/Images/case-studies/snippz/feature-poster.webp"]);
  const probe=execFileSync("ffprobe",["-v","error","-show_entries","stream=width,height:format=duration","-of","json","public/Video/snippz-feature-loop.mp4"],{encoding:"utf8"});
  const meta=JSON.parse(probe); if(Number(meta.format.duration)<20||Number(meta.format.duration)>25||meta.streams[0].width!==1280||meta.streams[0].height!==720)throw new Error("Unexpected video output: "+probe);
  console.log(probe);
} finally { await browser.close(); }
