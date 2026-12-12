import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('loads meaningful content, all artwork, and a healthy console', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`) })
  await page.goto('./')
  await expect(page).toHaveURL(/\/Portfolio_SneakerTheme\/$/)
  await expect(page).toHaveTitle('Kalyan Challa — Code. Court. Culture.')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('ABOUT CODE.')
  for (const id of ['work', 'person', 'off-duty', 'contact']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded()
    await expect(page.locator(`#${id}`)).toBeVisible()
  }
  await expect.poll(() => page.locator('img').evaluateAll(images => images.every(image => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0))).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(errors).toEqual([])
})

test('hero modes change the introduction and real destinations without clipping', async ({ page }) => {
  await page.goto('./')
  const modes = page.getByRole('group', { name: 'Choose your side' })
  for (const [mode, heading, cta, href] of [
    ['Sneakerhead', 'GREAT KICKS.', 'Discover Fashionate', '#fashionate'],
    ['Off duty', 'GREAT PEOPLE.', 'Step into my world', '#off-duty'],
    ['Developer', 'ABOUT CODE.', 'Explore my work', '#work'],
  ]) {
    await modes.getByRole('button', { name: mode, exact: true }).click()
    await expect(modes.getByRole('button', { name: mode, exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
    await expect(page.getByRole('link', { name: cta, exact: true })).toHaveAttribute('href', href)
    expect(await page.getByRole('heading', { level: 1 }).locator('span').evaluateAll(spans => spans.every(span => {
      const range = document.createRange(); range.selectNodeContents(span)
      const rect = range.getBoundingClientRect()
      return rect.left >= 0 && rect.right <= innerWidth
    }))).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('avatar introduces all eight sides, traps focus, and restores it on Escape', async ({ page }) => {
  await page.goto('./')
  const opener = page.getByRole('button', { name: 'Meet my avatar: introduction and personal modes' })
  await opener.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  for (const [label, copy] of [
    ['Meet me', 'Amrita Vishwa Vidyapeetham'], ['The developer', 'FastAPI'], ['Style', 'Fashionate'],
    ['Stories', 'Until Love Sets Us Apart'], ['Court', 'volleyball'], ['Cinema', 'Telugu'],
    ['Comfort food', 'naatu kodi'], ['Good company', 'teasing'],
  ]) {
    await dialog.getByRole('button', { name: label, exact: true }).click()
    await expect(dialog.locator('.guide-story')).toContainText(copy)
  }
  await dialog.getByRole('button', { name: 'Next mode', exact: true }).click()
  await expect(dialog.getByRole('heading', { name: 'HEY, I’M KALYAN.' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Close dialog' }).focus()
  await page.keyboard.press('Shift+Tab')
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(opener).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
})

test('read-aloud is opt-in, reads the selected story, and stops on mode changes', async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.set(window, '__speechText', '')
    Reflect.set(window, '__speechCancels', 0)
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
      cancel: () => Reflect.set(window, '__speechCancels', Reflect.get(window, '__speechCancels') + 1),
      speak: (utterance: SpeechSynthesisUtterance) => Reflect.set(window, '__speechText', utterance.text),
    } })
  })
  await page.goto('./')
  await page.getByRole('button', { name: 'Meet my avatar: introduction and personal modes' }).click()
  const dialog = page.getByRole('dialog')
  expect(await page.evaluate(() => Reflect.get(window, '__speechText'))).toBe('')
  await dialog.getByRole('button', { name: 'Stories', exact: true }).click()
  await dialog.getByRole('button', { name: 'Read aloud', exact: true }).click()
  await expect(dialog.getByRole('button', { name: 'Stop reading', exact: true })).toBeVisible()
  expect(await page.evaluate(() => Reflect.get(window, '__speechText'))).toContain('Until Love Sets Us Apart')
  const cancels = await page.evaluate(() => Reflect.get(window, '__speechCancels'))
  await dialog.getByRole('button', { name: 'Next mode', exact: true }).click()
  await expect(dialog.getByRole('button', { name: 'Read aloud', exact: true })).toBeVisible()
  expect(await page.evaluate(() => Reflect.get(window, '__speechCancels'))).toBeGreaterThan(cancels)
  await dialog.getByRole('button', { name: 'Close dialog' }).click()
  await expect(dialog).not.toBeVisible()
})

test('unsupported speech still exposes complete text introductions', async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(window, 'speechSynthesis'); Reflect.deleteProperty(window, 'SpeechSynthesisUtterance') })
  await page.goto('./')
  await page.getByRole('button', { name: 'Meet my avatar: introduction and personal modes' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('button', { name: 'Read aloud' })).toBeDisabled()
  await expect(dialog.getByRole('status')).toContainText('All introductions are available as text.')
  await expect(dialog).toContainText('Kalyan Kumar Reddy Challa')
})

test('every project opens substantive details and Fashionate states MVP limitations', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Explore project', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog.getByRole('heading', { name: 'Fashionate', exact: true })).toBeVisible()
  await expect(dialog).toContainText('fictional demo catalog')
  await expect(dialog).toContainText('optional configuration')
  await expect(dialog.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute('href', 'https://github.com/Kalyan-4406/Fashionate')
  await dialog.getByRole('button', { name: 'Close dialog' }).click()
  for (const [name, expected] of [
    ['VaakMitra', '247 Tamil letters'], ['ImmunoGraph', '46 typed tools'],
    ['Living Documentation', 'RabbitMQ'], ['Smart Trolley', 'STM32F401CCU6'],
  ]) {
    await page.getByRole('button', { name: `Explore ${name}`, exact: true }).click()
    await expect(dialog.getByRole('heading', { name, exact: true })).toBeVisible()
    await expect(dialog).toContainText(expected)
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
  }
})

test('personal interests expose the requested books, sports, food, movies, and friends', async ({ page }) => {
  await page.goto('./')
  const section = page.locator('#off-duty')
  for (const [name, expected] of [
    ['Stories', 'U n Me… It’s Complicated'], ['Court', 'Badminton or volleyball'],
    ['Cinema', 'Telugu cinema'], ['Comfort food', 'Ragi sangati with naatu kodi'],
    ['Good company', 'teasing'], ['Style', 'Sneakers'],
  ]) {
    await section.getByRole('button', { name, exact: true }).click()
    await expect(section.locator('.topic-content')).toContainText(expected)
  }
  await section.getByRole('button', { name: 'Explore my off-duty side' }).click()
  await expect(page.getByRole('dialog').getByRole('button', { name: 'Style', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

test('resume downloads as a real PDF and contact links work', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('./')
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download resume' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('Kalyan-Challa-Resume.pdf')
  const pdf = await page.request.get('./Kalyan-Challa-Resume.pdf')
  expect(pdf.status()).toBe(200)
  expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF')
  await expect(page.getByRole('link', { name: 'Say hello', exact: true })).toHaveAttribute('href', 'mailto:kalyanchalla44@gmail.com')
  await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/Kalyan-4406')
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', 'https://www.linkedin.com/in/kalyan-c-0b92422b8/')
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await expect(page.getByRole('button', { name: 'Email copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('kalyanchalla44@gmail.com')
})

test('page and avatar pass automated accessibility checks', async ({ page }) => {
  await page.goto('./')
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.evaluate(() => document.fonts.ready)
  const pageScan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(pageScan.violations).toEqual([])
  await page.getByRole('button', { name: 'Meet my avatar: introduction and personal modes' }).click()
  const avatarScan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
  expect(avatarScan.violations).toEqual([])
})

test('reduced motion removes decorative animation and perspective', async ({ page }) => {
  await page.goto('./')
  expect(await page.locator('.hero-sneaker').evaluate(element => getComputedStyle(element).animationName)).toBe('none')
  expect(await page.locator('.hero-art').evaluate(element => getComputedStyle(element).transform)).toBe('none')
})
