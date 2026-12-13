const { test, before, after } = require("node:test")
const assert = require("node:assert/strict")
const { readFile, readdir } = require("node:fs/promises")
const path = require("node:path")
const puppeteer = require("puppeteer")

const origin = "https://portal.test"
const output = path.resolve(__dirname, "../public")
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".json": "application/json",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
}

// Serve the production files with a static host's 404 fallback, without a
// listening port or requests to analytics services.
async function serve(request) {
  const url = new URL(request.url())
  if (url.origin !== origin) return request.abort()
  const file = url.pathname.endsWith("/")
    ? url.pathname + "index.html"
    : url.pathname
  try {
    const body = await readFile(path.join(output, file))
    await request.respond({ body, contentType: types[path.extname(file)] })
  } catch (error) {
    if (error.code !== "ENOENT") throw error
    const body = await readFile(path.join(output, "404.html"))
    await request.respond({ status: 404, contentType: types[".html"], body })
  }
}

let browser
before(async () => {
  browser = await puppeteer.launch()
})
after(async () => {
  await browser?.close()
})

async function visit(t, route, language = "en", width = 375) {
  const context = await browser.createBrowserContext()
  const page = await context.newPage()
  const errors = []
  const resumes = []
  t.after(async () => {
    await context.close()
    assert.deepEqual(errors, [])
  })
  page.setDefaultTimeout(10000)
  await page.setViewport({ width, height: 812 })
  await page.evaluateOnNewDocument(lang => {
    Object.defineProperty(navigator, "languages", { get: () => [lang] })
  }, language)
  await page.setRequestInterception(true)
  page.on("pageerror", error => errors.push(error.message))
  page.on("request", request => {
    const pathname = new URL(request.url()).pathname
    if (pathname.endsWith("/resume/page-data.json")) resumes.push(pathname)
    serve(request).catch(error => errors.push(error.message))
  })
  await page.goto(origin + route, { waitUntil: "networkidle0" })
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    ),
    true
  )
  return { page, resumes }
}

for (const [route, language, home] of [
  ["/zh/404/", "en", "/zh/"],
  ["/missing/", "zh-CN", "/zh/"],
  ["/zh/missing/", "en", "/zh/"],
  ["/missing/", "en", "/"],
]) {
  test(`404 and return home from ${route} (${language})`, async t => {
    const { page } = await visit(t, route, language)
    assert.match(
      await page.$eval("main h1", el => el.innerText),
      home === "/" ? /Not Found/ : /页面未找到/
    )
    await page.click("main a")
    await page.waitForFunction(
      expected =>
        location.pathname === expected &&
        document.querySelector("main h1") &&
        !document.querySelector("main h1").innerText.includes("404"),
      {},
      home
    )
  })
}

for (const lang of ["en", "zh"]) {
  const prefix = lang === "zh" ? "/zh" : ""
  test(`Only the ${lang} CV is warmed and opened from home`, async t => {
    const { page, resumes } = await visit(
      t,
      "/",
      lang,
      lang === "zh" ? 375 : 1280
    )
    assert.deepEqual(resumes, [`/page-data${prefix}/resume/page-data.json`])
    const intro = await page.$eval("main p", el => el.innerText)
    assert.match(intro, lang === "zh" ? /博士学位/ : /earned my PhD/)
    if (lang === "zh") await page.click("button[aria-controls]")
    await page.click("[data-resume-link]")
    await page.waitForSelector('main a[href="/files/jiduo_cv.pdf"]')
    const cv = await page.$eval("main", el => el.innerText)
    assert.match(cv, /2021–2025/)
    assert.doesNotMatch(cv, /PhD student|博士研究生|2021-present/i)
    assert.equal(resumes.length, 1)
  })

  test(`${lang} project links and hybrid prediction article`, async t => {
    const { page } = await visit(t, prefix + "/project/")
    assert.ok(
      await page.$('a[href="https://doi.org/10.1007/s00170-024-14867-z"]')
    )
    await page.click(`main a[href="${prefix}/project/hybrid-prediction/"]`)
    await page.waitForSelector(
      'a[href="https://doi.org/10.1016/j.procir.2026.01.174"]'
    )
    assert.match(
      await page.$eval("main", el => el.innerText),
      lang === "zh" ? /五个阶段/ : /five stages/
    )
    assert.equal(
      new URL(page.url()).pathname,
      prefix + "/project/hybrid-prediction/"
    )
  })
}

test("Update articles use the site sans-serif font", async t => {
  const { page } = await visit(t, "/update/jiduo-pass-his-phd-exam/")
  const family = await page.$eval(
    ".update-prose p",
    el => getComputedStyle(el).fontFamily
  )
  assert.match(family, /Instrument Sans.*sans-serif/)
})

test("Project pages have no placeholder links", async () => {
  for (const prefix of ["project", "zh/project"]) {
    const dir = path.join(output, prefix)
    for (const file of await readdir(dir, { recursive: true })) {
      if (file.endsWith(".html"))
        assert.doesNotMatch(
          await readFile(path.join(dir, file), "utf8"),
          /href="#"/,
          file
        )
    }
  }
})
