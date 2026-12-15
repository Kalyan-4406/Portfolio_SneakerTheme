import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = ['professional/overview', 'professional/projects', 'professional/about', 'professional/contact', 'professional/project/santaverse', 'creative/storybook', 'creative/storybook/read', 'creative/toonverse/read', 'creative/ai-lab/read', 'creative/robotics/read', 'creative/food/read', 'creative/projects/read', 'creative/courtside/read']
const repositories = [
  ['fashionate', 'Fashionate', 'https://github.com/Kalyan-4406/Fashionate'],
  ['vaakmitra', 'VaakMitra', 'https://github.com/Ajey95/VaakMitra'],
  ['immunograph', 'ImmunoGraph', 'https://github.com/Ajey95/immuno-graph'],
  ['living-docs', 'Living Documentation', 'https://github.com/DocPulseAI/documents-generator'],
  ['smart-trolley', 'Smart Trolley', 'https://github.com/Ajey95/TrolleyMakers'],
  ['santaverse', 'SantaVerse', 'https://github.com/Kalyan-4406/SantaVerse'],
]

test('every primary route loads its artwork without errors or page overflow', async ({ page }) => {
  test.setTimeout(90000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`) })
  for (const route of routes) {
    await page.goto(`./#/${route}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect.poll(() => page.locator('img').evaluateAll(images => images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route).toBe(true)
    await expect(page).toHaveTitle(/Kalyan Challa/)
  }
  expect(errors).toEqual([])
})

test('five colourways change the shoe, selected control and persisted preference', async ({ page }) => {
  await page.goto('./')
  const rail = page.getByRole('group', { name: 'Sneaker colourways' })
  for (const [name, id, file] of [['Chicago', 'chicago', 'sneaker-kk-tongue'], ['Court Purple', 'purple', 'court-purple-kk-tongue'], ['Volt', 'volt', 'volt-runner-kk'], ['Panda', 'panda', 'panda-court-kk-tongue'], ['University Blue', 'university', 'university-blue-kk-tongue']]) {
    await rail.getByRole('button', { name, exact: true }).click()
    await expect(page.locator('.app-shell')).toHaveAttribute('data-theme', id)
    await expect(rail.getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.studio-sneaker')).toHaveAttribute('src', `/Portfolio_SneakerTheme/images/${file}.webp`)
    await expect.poll(() => page.locator('.studio-sneaker').evaluate(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)).toBe(true)
  }
  await rail.getByRole('button', { name: 'Court Purple', exact: true }).click()
  await page.reload()
  await expect(page.locator('.app-shell')).toHaveAttribute('data-theme', 'purple')
  await page.locator('.site-header').getByRole('link', { name: 'About', exact: true }).click()
  await expect(page.locator('.app-shell')).toHaveAttribute('data-theme', 'purple')
})

test('professional navigation uses real routes and browser history', async ({ page }) => {
  await page.goto('./')
  for (const [label, heading] of [['Projects', 'THE BUILD'], ['About', 'MORE THAN'], ['Contact', 'LET’S MAKE'], ['Overview', 'CODE WITH']]) {
    await page.locator('.site-header').getByRole('link', { name: label, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/professional/${label.toLowerCase()}$`))
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
  }
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('LET’S MAKE')
})

test('project filters show the matching collection and every project has a repository', async ({ page }) => {
  await page.goto('./#/professional/projects')
  const filters = page.getByRole('group', { name: 'Filter projects' })
  for (const [name, count] of [['Applied AI', 2], ['Developer tools', 1], ['Embedded', 1], ['Full stack', 1], ['Fashion', 0], ['All', 5]] as const) {
    await filters.getByRole('button', { name, exact: true }).click()
    await expect(page.locator('.build-row')).toHaveCount(count)
    if (name === 'Fashion') await expect(page.locator('#fashionate')).toBeVisible()
  }
  for (const [, name, url] of repositories.slice(1)) {
    const link = page.getByRole('link', { name: `GitHub repository for ${name}`, exact: true })
    await expect(link).toHaveAttribute('href', url)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})

test('all six case studies have substantive details and correct source links', async ({ page }) => {
  for (const [id, name, url] of repositories) {
    await page.goto(`./#/professional/project/${id}`)
    await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible()
    await expect(page.locator('.project-highlights li')).not.toHaveCount(0)
    await expect(page.locator('.project-context')).toContainText('The problem')
    await expect(page.locator('.project-context')).toContainText('How it works')
    await expect(page.locator('.project-context')).toContainText('What it produces')
    await expect(page.getByRole('link', { name: /^View on GitHub/ })).toHaveAttribute('href', url)
    if (id === 'fashionate') { await expect(page.locator('.project-note')).toContainText('fictional demo catalog'); await expect(page.locator('.project-note')).toContainText('optional configuration') }
  }
  await page.getByRole('link', { name: 'All projects', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('COLLECTION.')
})

test('SantaVerse is discoverable with live and private source links and accurate project notes', async ({ page }) => {
  await page.goto('./#/professional/overview')
  await expect(page.locator('.selected-work').getByRole('link', { name: 'SantaVerse', exact: true })).toBeVisible()
  await page.goto('./#/professional/projects')
  await expect(page.locator('.filter-rail')).toContainText('6 PROJECTS')
  await page.getByRole('button', { name: 'Full stack', exact: true }).click()
  await expect(page.locator('.build-row')).toHaveCount(1)
  await page.getByRole('link', { name: 'Read SantaVerse case study', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'SantaVerse', exact: true })).toBeVisible()
  await expect(page.locator('.project-preview img')).toHaveAttribute('src', /santaverse-gateway.webp$/)
  const live = page.getByRole('link', { name: 'Visit live site', exact: true })
  await expect(live).toHaveAttribute('href', 'https://santaverse-sigma.vercel.app')
  await expect(live).toHaveAttribute('target', '_blank')
  await expect(live).toHaveAttribute('rel', 'noopener noreferrer')
  await expect(page.getByRole('link', { name: 'View on GitHub (private)', exact: true })).toHaveAttribute('href', 'https://github.com/Kalyan-4406/SantaVerse')
  await expect(page.locator('.project-note')).toContainText('remain under validation')
  await expect(page.locator('.project-note')).toContainText('repository is private')
  await expect(page.locator('.stack-list')).toContainText('Next.js')
  await expect(page.locator('.stack-list')).toContainText('Supabase')
  await page.goto('./#/creative/ai-lab/read')
  await page.getByRole('group', { name: 'Lab project selection' }).getByRole('button', { name: /SantaVerse/ }).click()
  await page.getByRole('button', { name: 'Pipeline', exact: true }).click()
  await expect(page.locator('.pipeline')).toContainText('Atomic draw validation')
  await expect(page.locator('.console-links').getByRole('link', { name: 'Visit live site', exact: true })).toHaveAttribute('href', 'https://santaverse-sigma.vercel.app')
  await page.goto('./#/creative/projects/read')
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('Supabase')
  await expect(page.locator('.build-row')).toHaveCount(1)
  await expect(page.locator('.build-row')).toContainText('SantaVerse')
})

test('all seven hub options open directly and every world exits to Off the Clock', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('./#/creative/storybook')
  for (const id of ['storybook', 'toonverse', 'ai-lab', 'robotics', 'food', 'projects', 'courtside']) {
    const option = page.locator(`.world-selector a[href="#/creative/${id}/read"]`)
    await option.focus()
    await expect(page.getByRole('link', { name: 'Open this world' })).toHaveAttribute('href', `#/creative/${id}/read`)
    await expect.poll(() => page.locator('.world-preview-art img').evaluate(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0)).toBe(true)
    await option.click()
    await expect(page).toHaveURL(new RegExp(`/creative/${id}/read$`))
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('link', { name: 'Exit to Off the Clock', exact: true }).click()
    await expect(page).toHaveURL(/creative\/storybook$/)
    await expect(page.locator('.world-selector')).toBeVisible()
  }
  await page.locator('.world-selector a[href="#/creative/courtside/read"]').focus()
  await page.getByRole('link', { name: 'Open this world' }).click()
  await expect(page).toHaveURL(/creative\/courtside\/read$/)
  await page.getByRole('link', { name: 'Exit to Off the Clock', exact: true }).click()
  await expect(page.locator('.world-selector')).toBeVisible()
})

test('storybook turns chapters, opens contents, and remembers the reading position', async ({ page }) => {
  await page.goto('./#/creative/storybook/read')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kalyan, Unfiltered')
  await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Previous chapter', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Next chapter', exact: true }).click()
  await expect(page.locator('.book-body')).toContainText('Until Love Sets Us Apart')
  await expect(page.locator('.book-body')).toContainText('U n Me… It’s Complicated')
  await page.getByRole('button', { name: 'Chapter contents', exact: true }).click()
  await page.getByRole('navigation', { name: 'Chapter contents' }).getByRole('button', { name: /DRESS WITH INTENTION/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('DRESS WITH INTENTION.')
  await expect(page.getByRole('button', { name: 'Next chapter', exact: true })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Close book', exact: true })).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('DRESS WITH INTENTION.')
  await page.getByRole('button', { name: 'Go to chapter 4', exact: true }).click()
  await expect(page.locator('.book-body')).toContainText('naatu kodi')
  const chapterImages = new Set<string>()
  for (let chapter = 1; chapter <= 7; chapter++) {
    await page.getByRole('button', { name: `Go to chapter ${chapter}`, exact: true }).click()
    const image = page.locator('.book-left>img')
    await expect.poll(() => image.evaluate(element => element instanceof HTMLImageElement && element.complete && element.naturalWidth > 0)).toBe(true)
    chapterImages.add((await image.getAttribute('src'))!)
    await expect(image).toHaveAttribute('alt', /.+/)
  }
  expect(chapterImages.size).toBe(7)
  await page.getByRole('button', { name: 'Close book', exact: true }).click()
  await expect(page.locator('.closed-book')).toBeVisible()
  await page.getByRole('link', { name: 'Exit to Off the Clock', exact: true }).click()
  await expect(page.locator('.world-selector')).toBeVisible()
})

test('bottom book corners support clicks, drags, keyboard turns, and closing', async ({ page }) => {
  await page.goto('./#/creative/storybook/read')
  await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
  await page.getByRole('button', { name: 'Turn to next chapter from bottom-right corner', exact: true }).click()
  await expect(page.locator('.book-meta').first()).toContainText('02 / 07')
  const corner = page.getByRole('button', { name: 'Turn to next chapter from bottom-right corner', exact: true })
  await corner.scrollIntoViewIfNeeded()
  const bounds = (await corner.boundingBox())!
  await page.mouse.move(bounds.x + 40, bounds.y + 40)
  await page.mouse.down()
  await page.mouse.move(bounds.x - 60, bounds.y + 5, { steps: 8 })
  await page.mouse.up()
  await expect(page.locator('.book-meta').first()).toContainText('03 / 07')
  const previous = page.getByRole('button', { name: 'Turn to previous chapter from bottom-left corner', exact: true })
  await previous.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.book-meta').first()).toContainText('02 / 07')
  await previous.click()
  await page.getByRole('button', { name: 'Close book from bottom-left corner', exact: true }).click()
  await expect(page.locator('.closed-book')).toBeVisible()
})

test('physical page animation and paper sound respond to turns and mute', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    Reflect.set(window, '__paperStarts', 0)
    const Native = window.AudioContext
    window.AudioContext = class extends Native {
      constructor(options?: AudioContextOptions) { super(options); Reflect.set(window, '__paperContext', this) }
      createBufferSource() {
        const source = super.createBufferSource()
        const start = source.start.bind(source)
        source.start = (...args: Parameters<AudioBufferSourceNode['start']>) => { Reflect.set(window, '__paperStarts', Reflect.get(window, '__paperStarts') + 1); start(...args) }
        return source
      }
    }
  })
  await page.goto('./#/creative/storybook/read')
  expect(await page.evaluate(() => Reflect.get(window, '__paperStarts'))).toBe(0)
  const coverAxe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(coverAxe.violations).toEqual([])
  await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const sheet = document.querySelector('.turn-sheet')
      if (sheet) { Reflect.set(window, '__paperAnimation', getComputedStyle(sheet).animationName); observer.disconnect() }
    })
    observer.observe(document.querySelector('.book-spread')!, { childList: true })
  })
  await page.getByRole('button', { name: 'Next chapter', exact: true }).click()
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__paperAnimation'))).toBe('turn-forward')
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__paperStarts'))).toBe(1)
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__paperContext')?.state)).toBe('running')
  await expect(page.locator('.turn-sheet')).toHaveCount(0)
  await page.getByRole('button', { name: 'Mute page-turn sound', exact: true }).click()
  await page.getByRole('button', { name: 'Next chapter', exact: true }).click()
  await expect(page.locator('.turn-sheet')).toHaveCount(0)
  expect(await page.evaluate(() => Reflect.get(window, '__paperStarts'))).toBe(1)
  await expect(page.getByRole('button', { name: 'Enable page-turn sound', exact: true })).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('link', { name: 'Exit to Off the Clock', exact: true }).click()
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__paperContext')?.state)).toBe('closed')
})

test('KK branding and distinct backgrounds work across all five studio themes', async ({ page }) => {
  test.setTimeout(90000)
  for (const name of ['University Blue', 'Chicago', 'Court Purple', 'Volt', 'Panda']) {
    await page.goto('./#/professional/overview')
    await page.getByRole('group', { name: 'Sneaker colourways' }).getByRole('button', { name, exact: true }).click()
    await expect(page.locator('.wordmark')).toHaveText('KK')
    const patterns = new Set<string>()
    for (const route of ['projects', 'about', 'contact']) {
      await page.locator('.site-header').getByRole('link', { name: new RegExp(`^${route}$`, 'i') }).click()
      await expect(page.locator('.app-shell')).toHaveAttribute('data-page', route)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}/${route}`).toBe(true)
      const background = await page.locator('.app-shell').evaluate(element => getComputedStyle(element).backgroundImage)
      expect(background).not.toBe('none')
      patterns.add(background)
    }
    expect(patterns.size).toBe(3)
  }
})

test('Volt and Panda retain accessible contrast on the customized studio pages', async ({ page }) => {
  test.setTimeout(120000)
  for (const theme of ['Volt', 'Panda']) {
    await page.goto('./#/professional/overview')
    await page.getByRole('group', { name: 'Sneaker colourways' }).getByRole('button', { name: theme, exact: true }).click()
    for (const route of ['projects', 'about', 'contact']) {
      await page.goto(`./#/professional/${route}`)
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(result.violations, `${theme}/${route}`).toEqual([])
    }
  }
})

test('Alien Signal power modes and banter update visible state', async ({ page }) => {
  await page.goto('./#/creative/toonverse/read')
  const modes = page.getByRole('group', { name: 'Power modes' })
  for (const name of ['Speed', 'Strength', 'Focus', 'Chill']) {
    const button = modes.getByRole('button', { name: new RegExp(name, 'i') })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
  }
  await expect(page.locator('.power-message')).toContainText('Ice cream')
  const initial = await page.locator('blockquote').innerText()
  await page.getByRole('button', { name: 'Shuffle the banter' }).click()
  await expect(page.locator('blockquote')).not.toHaveText(initial)
})

test('original soundtrack is opt-in and real audio starts, changes volume, and stops', async ({ page }) => {
  await page.addInitScript(() => {
    const NativeContext = window.AudioContext
    window.AudioContext = class extends NativeContext { constructor(options?: AudioContextOptions) { super(options); Reflect.set(window, '__portfolioAudio', this) } }
  })
  await page.goto('./#/creative/toonverse/read')
  expect(await page.evaluate(() => Reflect.get(window, '__portfolioAudio'))).toBeUndefined()
  await page.getByRole('button', { name: 'Play soundtrack', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Pause soundtrack', exact: true })).toBeVisible()
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__portfolioAudio')?.state)).toBe('running')
  await page.getByRole('slider', { name: /Volume/ }).fill('15')
  await expect(page.locator('.volume-control output')).toHaveText('15%')
  await page.getByRole('button', { name: 'Pause soundtrack', exact: true }).click()
  await expect.poll(() => page.evaluate(() => Reflect.get(window, '__portfolioAudio')?.state)).toBe('closed')
  await expect(page.getByRole('button', { name: 'Play soundtrack', exact: true })).toBeVisible()
})

test('AI lab switches projects, pipeline, and evidence without claiming live execution', async ({ page }) => {
  await page.goto('./#/creative/ai-lab/read')
  await expect(page.getByRole('group', { name: 'Lab views' }).getByRole('button', { name: 'Overview', exact: true })).toHaveAttribute('aria-pressed', 'true')
  for (const [, name] of repositories) {
    await page.getByRole('group', { name: 'Lab project selection' }).getByRole('button', { name: new RegExp(name) }).click()
    await expect(page.locator('.project-context')).toContainText('The problem')
    await expect(page.locator('.project-context')).toContainText('How it works')
    await expect(page.locator('.project-context')).toContainText('What it produces')
  }
  await page.getByRole('group', { name: 'Lab project selection' }).getByRole('button', { name: /VaakMitra/ }).click()
  await page.getByRole('group', { name: 'Lab views' }).getByRole('button', { name: 'Pipeline', exact: true }).click()
  await expect(page.locator('.pipeline')).toContainText('UNSCORABLE')
  await page.getByRole('group', { name: 'Lab project selection' }).getByRole('button', { name: /ImmunoGraph/ }).click()
  await expect(page.locator('.pipeline')).toContainText('Typed Zod contracts')
  await page.getByRole('group', { name: 'Lab views' }).getByRole('button', { name: 'Evidence', exact: true }).click()
  await expect(page.locator('.evidence-list')).toContainText('SHA-256')
  await expect(page.locator('.console-links').getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/Ajey95/immuno-graph')
  await expect(page.locator('.lab-footnote')).toContainText('NO LIVE ASSESSMENT')
})

test('project themes follow each project in the lab and full case study with accessible contrast', async ({ page }) => {
  test.setTimeout(150000)
  const backgrounds = new Set<string>()
  for (const [id, name] of repositories) {
    await page.goto('./#/creative/ai-lab/read')
    await page.getByRole('group', { name: 'Lab project selection' }).getByRole('button', { name: new RegExp(name) }).click()
    await expect(page.locator('.lab-world')).toHaveAttribute('data-project', id)
    await expect(page.locator('.lab-world>.project-backdrop')).toBeVisible()
    backgrounds.add(await page.locator('.lab-world').evaluate(element => getComputedStyle(element).backgroundColor))
    const labScan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(labScan.violations, `lab/${id}`).toEqual([])
    await page.locator('.console-links').getByRole('link', { name: 'Read the full case study' }).click()
    await expect(page.locator('.project-case-scene')).toHaveAttribute('data-project', id)
    const caseScan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(caseScan.violations, `case/${id}`).toEqual([])
  }
  expect(backgrounds.size).toBe(6)
})

test('3D sneakers follow the cursor through a full circle without opening options', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('./#/professional/overview')
  const viewer = page.locator('.sneaker-viewer')
  const host = viewer.locator('.sneaker-canvas')
  await host.scrollIntoViewIfNeeded()
  await expect(viewer).toHaveAttribute('data-status', 'ready')
  await expect(viewer.getByRole('button')).toHaveCount(0)
  await expect(page.getByText('Inspect in 360', { exact: false })).toHaveCount(0)
  await expect(host).toHaveAttribute('data-vertices', '13540')
  await expect(host).toHaveAttribute('data-brand-locations', /tongue/)
  await expect(page.locator('.studio-wardrobe-caption')).toHaveText("KK's Wardrode")
  const box = (await host.boundingBox())!
  const images: Buffer[] = []
  for (const x of [.001, .25, .5, .75, .999]) {
    await page.mouse.move(box.x + box.width * x, box.y + box.height * .5)
    const target = (x - .5) * Math.PI * 2
    await expect.poll(async () => Math.abs(Number(await host.getAttribute('data-yaw')) - target)).toBeLessThan(.002)
    images.push(await host.locator('canvas').screenshot())
  }
  expect(images[1].equals(images[3])).toBe(false)
  expect(Number(await host.getAttribute('data-yaw'))).toBeGreaterThan(3.13)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.mouse.move(box.x + box.width * .5, box.y + box.height * .5)
  await expect.poll(async () => Math.abs(Number(await host.getAttribute('data-yaw')))).toBeLessThan(.002)
  const frames = await host.getAttribute('data-frames')
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  expect(await host.getAttribute('data-frames')).toBe(frames)
  await host.focus()
  await page.keyboard.press('ArrowRight')
  await expect.poll(async () => Number(await host.getAttribute('data-yaw'))).toBeGreaterThan(.7)
  await page.keyboard.press('Home')
  await expect.poll(async () => Math.abs(Number(await host.getAttribute('data-yaw')))).toBeLessThan(.002)
  for (const [name, id] of [['Chicago', 'chicago'], ['Court Purple', 'purple'], ['Volt', 'volt'], ['Panda', 'panda']]) {
    await page.getByRole('group', { name: 'Sneaker colourways' }).getByRole('button', { name, exact: true }).click()
    await expect(host).toHaveAttribute('data-theme', id)
    if (id === 'volt' || id === 'panda') {
      await page.evaluate(() => Promise.all(document.querySelector('.app-shell')!.getAnimations().map(animation => animation.finished.catch(() => undefined))))
      const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
      expect(scan.violations, `cursor 3D / ${id}`).toEqual([])
    }
  }
})

test('3D keeps the artwork when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: Parameters<typeof original>) {
      if (args[0] === 'webgl2') return null
      return Reflect.apply(original, this, args)
    } as typeof original
  })
  await page.goto('./#/professional/overview')
  await page.locator('.sneaker-canvas').scrollIntoViewIfNeeded()
  await expect(page.locator('.sneaker-viewer')).toHaveAttribute('data-status', 'unavailable')
  await expect(page.getByRole('status')).toContainText('3D is unavailable')
  await expect(page.locator('.viewer-poster')).toBeVisible()
  await expect(page.locator('.sneaker-viewer').getByRole('button')).toHaveCount(0)
})

test('personal worlds have direct 3D shoes and no inspection dialogs', async ({ page }) => {
  for (const route of ['storybook', 'toonverse/read', 'food/read']) {
    await page.goto(`./#/creative/${route}`)
    const viewer = page.locator('.sneaker-viewer')
    await viewer.scrollIntoViewIfNeeded()
    await expect(viewer).toHaveAttribute('data-status', 'ready')
    await expect(viewer.getByRole('button')).toHaveCount(0)
    await expect(page.getByRole('button', { name: /360.*sneaker view/ })).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('workbench demo calculates a bill and enforces checkout and reset states', async ({ page }) => {
  await page.goto('./#/creative/robotics/read')
  await expect(page.locator('.hardware-flow')).toContainText('STM32F401')
  await page.getByRole('button', { name: 'Bill demo', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Scan demo item', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'Start session', exact: true }).click()
  await page.getByRole('combobox', { name: 'Sample RFID item' }).selectOption('water')
  await page.getByRole('button', { name: 'Scan demo item', exact: true }).click()
  await page.getByRole('button', { name: 'Scan demo item', exact: true }).click()
  await page.getByRole('combobox', { name: 'Sample RFID item' }).selectOption('notebook')
  await page.getByRole('button', { name: 'Scan demo item', exact: true }).click()
  await expect(page.locator('.billing-receipt>p>strong')).toHaveText('₹85')
  await page.getByRole('button', { name: 'Checkout', exact: true }).click()
  await expect(page.getByRole('status')).toContainText('Checkout complete. Total ₹85.')
  await expect(page.getByRole('button', { name: 'Scan demo item', exact: true })).toBeDisabled()
  await page.getByRole('button', { name: 'New session', exact: true }).click()
  await expect(page.locator('.billing-receipt>p>strong')).toHaveText('₹0')
})

test('food, fashion search, sports, and cinema expose the owner’s interests', async ({ page }) => {
  await page.goto('./#/creative/food/read')
  await expect(page.locator('.food-details')).toContainText('Ragi sangati + naatu kodi')
  await page.getByRole('group', { name: 'Comfort food choices' }).getByRole('button', { name: /SOMETHING SWEET/ }).click()
  await expect(page.locator('.food-photo img')).toHaveAttribute('src', /ice-cream.webp$/)
  await page.goto('./#/creative/projects/read')
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('FastAPI')
  await expect(page.locator('.build-row')).toHaveCount(2)
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('unmatched query')
  await expect(page.locator('.empty-search')).toBeVisible()
  await page.goto('./#/creative/courtside/read')
  await expect(page.locator('.courts-art img')).toHaveAttribute('src', /badminton-court.webp$/)
  await page.getByRole('group', { name: 'Favourite sports' }).getByRole('button', { name: 'Volleyball', exact: true }).click()
  await expect(page.locator('.court-note')).toContainText('good team')
  await expect(page.locator('.courts-art img')).toHaveAttribute('src', /volleyball-court.webp$/)
  await page.getByRole('button', { name: 'The big screen', exact: true }).click()
  await expect(page.locator('.courts-layout')).toContainText('Telugu movies')
  await expect(page.locator('.courts-art img')).toHaveAttribute('src', /cinema-night.webp$/)
})

test('avatar retains all introductions and restores keyboard focus on close', async ({ page }) => {
  await page.goto('./')
  const opener = page.getByRole('button', { name: 'Meet my avatar', exact: true })
  await opener.click()
  const dialog = page.getByRole('dialog')
  for (const [name, copy] of [['Meet me', 'Amrita Vishwa'], ['The developer', 'FastAPI'], ['Style', 'Fashionate'], ['Stories', 'Until Love Sets Us Apart'], ['Court', 'volleyball'], ['Cinema', 'Telugu'], ['Comfort food', 'naatu kodi'], ['Good company', 'teasing']]) {
    await dialog.getByRole('button', { name, exact: true }).click()
    await expect(dialog.locator('.guide-story')).toContainText(copy)
  }
  await dialog.getByRole('button', { name: 'Close dialog', exact: true }).focus()
  await page.keyboard.press('Shift+Tab')
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(opener).toBeFocused()
})

test('storybook narration reads the current chapter and stops when turning pages', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.set(window, '__said', '')
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { cancel: () => Reflect.set(window, '__cancelled', true), speak: (utterance: SpeechSynthesisUtterance) => Reflect.set(window, '__said', utterance.text) } })
  })
  await page.goto('./#/creative/storybook/read')
  await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
  await page.getByRole('button', { name: 'Go to chapter 2', exact: true }).click()
  await page.getByRole('button', { name: 'Read this chapter aloud', exact: true }).click()
  expect(await page.evaluate(() => Reflect.get(window, '__said'))).toContain('Until Love Sets Us Apart')
  await expect(page.getByRole('button', { name: 'Stop reading', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Next chapter', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Read this chapter aloud', exact: true })).toBeVisible()
  expect(await page.evaluate(() => Reflect.get(window, '__cancelled'))).toBe(true)
})

test('resume downloads as PDF and contact clipboard and destinations work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('./#/professional/about')
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('link', { name: 'kalyantar.pdf', exact: true }).click()
  expect((await downloadPromise).suggestedFilename()).toBe('kalyantar.pdf')
  const pdf = await page.request.get('./kalyantar.pdf')
  expect(pdf.status()).toBe(200)
  expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF')
  const pdfSource = (await pdf.body()).toString('latin1')
  for (const [, , url] of repositories) expect(pdfSource).toContain(url)
  expect(pdfSource).toContain('https://kalyan-4406.github.io/Portfolio_SneakerTheme/')
  expect(pdfSource).toContain('https://www.linkedin.com/in/kalyan-c-0b92422b8/')
  await page.goto('./#/professional/contact')
  await expect(page.getByRole('link', { name: 'Say hello', exact: true })).toHaveAttribute('href', 'mailto:kalyanchalla44@gmail.com')
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Email copied', exact: true })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('kalyanchalla44@gmail.com')
})

test('primary experiences pass automated accessibility checks', async ({ page }) => {
  test.setTimeout(90000)
  for (const route of ['professional/overview', 'professional/projects', 'creative/storybook', 'creative/storybook/read', 'creative/toonverse/read', 'creative/ai-lab/read', 'creative/food/read']) {
    await page.goto(`./#/${route}`)
    await page.evaluate(() => document.fonts.ready)
    if (route === 'creative/storybook/read') await page.getByRole('button', { name: 'Open Kalyan, Unfiltered', exact: true }).click()
    const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(scan.violations, route).toEqual([])
  }
})

test('reduced motion and unknown routes have working fallbacks', async ({ page }) => {
  await page.goto('./')
  expect(await page.locator('.studio-sneaker').evaluate(element => getComputedStyle(element).animationName)).toBe('none')
  expect(await page.locator('.studio-shoe-stage').evaluate(element => getComputedStyle(element).transform)).toBe('none')
  await page.goto('./#/missing-page')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('THIS PAIR WENT MISSING.')
  await page.getByRole('link', { name: 'Back to the studio' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('CODE WITH')
})
