import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(process.cwd());
const output = resolve(root, 'test-results/visual');
mkdirSync(output, { recursive: true });
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json'
};
const server = createServer((request, response) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  const file = resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }
  if (!existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
  response.end(readFileSync(file));
});
await new Promise((resolvePromise) => server.listen(0, '127.0.0.1', resolvePromise));

const address = server.address();
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const errors = [];

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 960 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce'
  });
  page.on('pageerror', (error) => errors.push(error.stack || error.message));

  await page.goto('http://127.0.0.1:' + address.port + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.landing');
  await page.waitForFunction(() => document.querySelector('#idx')?.data?.length >= 5);

  const desktop = await page.evaluate(() => {
    const shell = document.querySelector('.browser-shell').getBoundingClientRect();
    const sidebar = document.querySelector('#sidebar').getBoundingClientRect();
    const stage = document.querySelector('#stage').getBoundingClientRect();
    return {
      viewport: { width: innerWidth, height: innerHeight },
      shell: { x: shell.x, y: shell.y, width: shell.width, height: shell.height },
      sidebar: { x: sidebar.x, width: sidebar.width, height: sidebar.height },
      stage: { x: stage.x, width: stage.width, height: stage.height },
      pageWidth: document.documentElement.scrollWidth
    };
  });
  assert.equal(desktop.shell.width, 1440);
  assert.equal(desktop.shell.height, 960);
  assert.equal(desktop.sidebar.width, 264);
  assert.equal(desktop.stage.x, 264);
  assert.equal(desktop.sidebar.height, 960);
  assert.equal(desktop.stage.height, 960);
  assert.ok(desktop.pageWidth <= desktop.viewport.width, 'desktop layout has no horizontal overflow');

  const logo = page.locator('.brand img');
  assert.ok(await logo.isVisible(), 'the actual repository logo is visible');
  assert.equal(await logo.getAttribute('src'), './assets/logo.svg');
  assert.ok(await page.locator('.landing').getByText('A small, considered foundation for browser interfaces.').isVisible());
  assert.equal(await page.locator('ui-split-panel').count(), 0, 'the page shell has no adjustable divider');
  const treeText = await page.locator('#idx').innerText();
  assert.doesNotMatch(treeText, /\b(?:null|undefined)\b/i, 'the component index never shows null or undefined text');

  await page.screenshot({ path: resolve(output, 'browser-home-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-input'));
  await page.waitForSelector('.component-page h1');
  assert.equal(await page.locator('.component-page h1').innerText(), 'ui-input');
  assert.ok(await page.locator('.component-page ui-input').isVisible());
  await page.screenshot({ path: resolve(output, 'component-preview-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-copy-button'));
  const copyButton = page.locator('.component-page ui-copy-button');
  await copyButton.waitFor({ state: 'visible' });
  const copyDark = await copyButton.evaluate((element) => {
    const button = element.button;
    return {
      display: getComputedStyle(element).display,
      parentDisplay: getComputedStyle(element.parentElement).display,
      background: getComputedStyle(button).backgroundColor,
      color: getComputedStyle(button).color,
      variant: button.classList.contains('ui-btn--subtle'),
      label: button.textContent.trim(),
      live: element.status.getAttribute('aria-live')
    };
  });
  assert.ok(['flex', 'inline-flex'].includes(copyDark.display), 'copy action keeps a flex-based control layout');
  assert.equal(copyDark.parentDisplay, 'flex', 'copy action participates in the showcase flex stage');
  assert.equal(copyDark.background, 'rgba(0, 0, 0, 0)', 'copy action keeps the transparent Omorphia button surface');
  assert.equal(copyDark.variant, true, 'copy action uses the existing subtle button variant');
  assert.equal(copyDark.label, 'Copy install command');
  assert.equal(copyDark.live, 'polite', 'copy feedback has a polite live region');
  await page.screenshot({ path: resolve(output, 'copy-button-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-progress-ring'));
  const progress = page.locator('.component-page ui-progress-ring');
  await progress.waitFor({ state: 'visible' });
  assert.equal(await progress.getAttribute('role'), 'progressbar');
  assert.ok(['flex', 'inline-flex'].includes(await progress.evaluate((element) => getComputedStyle(element).display)), 'progress ring keeps a flex-based layout');
  assert.ok(await progress.locator('.ui-progress-ring__track').evaluate((element) => getComputedStyle(element).backgroundImage.includes('conic-gradient')));
  const ringFit = await progress.evaluate((element) => {
    element.setAttribute('size', '48');
    element.setAttribute('thickness', '12');
    element.setAttribute('value', '100');
    element.setAttribute('show-value', '');
    const track = element.querySelector('.ui-progress-ring__track');
    const value = element.querySelector('.ui-progress-ring__value');
    const trackRect = track.getBoundingClientRect();
    const valueRect = value.getBoundingClientRect();
    const thickness = parseFloat(getComputedStyle(element).getPropertyValue('--ui-progress-thickness')) || 0;
    const captionRect = element.querySelector('.ui-progress-ring__label').getBoundingClientRect();
    return { innerWidth: trackRect.width - thickness * 2, valueWidth: valueRect.width, scrollWidth: value.scrollWidth, clientWidth: value.clientWidth, trackBottom: trackRect.bottom, captionTop: captionRect.top };
  });
  assert.ok(ringFit.valueWidth <= ringFit.innerWidth - 1, 'progress value remains inside the ring interior at minimum size and maximum thickness');
  assert.ok(ringFit.scrollWidth <= ringFit.clientWidth + 1, 'the 100% value remains readable instead of clipping');
  assert.ok(ringFit.captionTop >= ringFit.trackBottom, 'the progress caption remains below the ring');
  await page.screenshot({ path: resolve(output, 'progress-ring-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-stat-card'));
  assert.ok(await page.locator('.component-page .ui-stat-card__value').isVisible());
  assert.equal(await page.locator('.component-page ui-stat-card').evaluate((element) => getComputedStyle(element).display), 'flex');
  await page.screenshot({ path: resolve(output, 'stat-card-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-breadcrumbs'));
  assert.equal(await page.locator('.component-page .demo ui-breadcrumbs [aria-current="page"]').count(), 1);
  await page.screenshot({ path: resolve(output, 'breadcrumbs-dark.png'), fullPage: true, animations: 'disabled' });


  await page.locator('#idx').evaluate((tree) => tree.select('ui-toolbar'));
  assert.equal(await page.locator('.component-page ui-toolbar').getAttribute('role'), 'toolbar');
  await page.screenshot({ path: resolve(output, 'toolbar-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-context-menu'));
  const contextMenu = page.locator('.component-page ui-context-menu');
  await contextMenu.evaluate((element) => element.openAt(360, 280, document.querySelector('#context-target')));
  await page.waitForFunction(() => document.querySelector('.component-page ui-context-menu')?.open === true);
  const contextSurface = await contextMenu.evaluate((element) => ({
    background: getComputedStyle(element.panel).backgroundColor,
    borderWidth: getComputedStyle(element.panel).borderWidth
  }));
  assert.equal(contextSurface.background, 'rgb(10, 10, 10)', 'context menu uses the opaque dark overlay token');
  assert.equal(contextSurface.borderWidth, '0px', 'context menu has no visible border');
  await page.screenshot({ path: resolve(output, 'context-menu-dark.png'), fullPage: true, animations: 'disabled' });
  await contextMenu.evaluate((element) => element.hide());

  await page.locator('#idx').evaluate((tree) => tree.select('ui-menubar'));
  assert.equal(await page.locator('.component-page ui-menubar').getAttribute('role'), 'menubar');
  assert.doesNotMatch(await page.locator('.component-page ui-menubar').innerText(), /\\bnull\\b/, 'menu item children never expose literal null text');
  await page.screenshot({ path: resolve(output, 'menubar-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-navigation-menu'));
  assert.equal(await page.locator('.component-page ui-navigation-menu nav a[href]').count(), 7, 'library navigation exposes the component and pattern links');
  assert.equal(await page.locator('.component-page ui-navigation-menu .ui-navigation-menu__trigger > ui-icon:last-child').count(), 2, 'nested navigation groups include clear submenu indicators');
  await page.screenshot({ path: resolve(output, 'navigation-menu-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-shortcut'));
  assert.equal(await page.locator('.component-page ui-shortcut kbd').count(), 3);
  await page.screenshot({ path: resolve(output, 'shortcut-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-calendar'));
  const standaloneCalendar = page.locator('.component-page ui-calendar');
  assert.equal(await standaloneCalendar.locator('[role="gridcell"]').count(), 42);
  assert.equal(await standaloneCalendar.locator('[data-date][tabindex="0"]').count(), 1);
  const calendarGeometry = await standaloneCalendar.evaluate((element) => {
    const day = element.querySelector('.ui-calendar__day').getBoundingClientRect();
    const month = element.querySelector('.ui-calendar__month').getBoundingClientRect();
    return { width: element.getBoundingClientRect().width, dayWidth: day.width, dayHeight: day.height, monthWidth: month.width };
  });
  assert.ok(calendarGeometry.width >= 300 && calendarGeometry.width <= 348, 'standalone calendar uses its intended readable width');
  assert.ok(calendarGeometry.dayHeight >= 36 && Math.abs(calendarGeometry.dayWidth - calendarGeometry.dayHeight) <= 1, 'calendar dates remain evenly sized and circular');
  assert.ok(calendarGeometry.monthWidth > 100, 'calendar month label has enough horizontal room');
  await page.screenshot({ path: resolve(output, 'calendar-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-kanban'));
  assert.equal(await page.locator('.component-page ui-kanban .ui-kanban__column').count(), 3);
  assert.equal(await page.locator('.component-page ui-kanban [data-card-id]').count(), 4);
  const reducedKanbanMotion = await page.locator('.component-page ui-kanban').evaluate((element) => {
    const moved = element.moveCard('audit', 'progress');
    return { moved, animations: [...element.querySelectorAll('.ui-kanban__card')].reduce((count, card) => count + card.getAnimations().length, 0) };
  });
  assert.equal(reducedKanbanMotion.moved, true, 'Kanban cards can move between columns');
  assert.equal(reducedKanbanMotion.animations, 0, 'Kanban skips motion when reduced motion is requested');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const kanbanMotion = await page.locator('.component-page ui-kanban').evaluate((element) => {
    const moved = element.moveCard('calendar', 'backlog');
    return { moved, animations: [...element.querySelectorAll('.ui-kanban__card')].reduce((count, card) => count + card.getAnimations().length, 0) };
  });
  assert.equal(kanbanMotion.moved, true, 'Kanban cards can move with motion enabled');
  assert.ok(kanbanMotion.animations > 0, 'Kanban card movement uses FLIP motion');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.screenshot({ path: resolve(output, 'kanban-dark.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-oauth-button'));
  await page.waitForFunction(() => document.querySelector('.component-page ui-oauth-button .ui-btn-label'));
  const oauthButton = page.locator('.component-page ui-oauth-button').first();
  const oauthLayout = await oauthButton.evaluate((element) => {
    const button = element.querySelector('.ui-btn');
    const wrapper = element.querySelector('.ui-btn-label');
    const logo = element.querySelector('.ui-oauth-logo');
    const label = element.querySelector('.ui-oauth-label');
    const logoRect = logo.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();
    return {
      wrapperDisplay: getComputedStyle(wrapper).display,
      logoGap: labelRect.left - logoRect.right,
      radius: getComputedStyle(button).borderTopLeftRadius,
      logoFilter: getComputedStyle(logo).filter,
      logoBlendMode: getComputedStyle(logo).mixBlendMode
    };
  });
  assert.equal(oauthLayout.wrapperDisplay, 'flex', 'OAuth icon and label use a shared flex layout');
  assert.ok(oauthLayout.logoGap >= 8, 'OAuth logos have clear spacing before their labels');
  assert.equal(oauthLayout.radius, '0px', 'OAuth buttons use square corners');
  assert.ok(oauthLayout.logoFilter.includes('invert(1)'), 'OAuth logos are monochrome white in dark mode');
  await page.screenshot({ path: resolve(output, 'oauth-buttons-dark.png'), fullPage: true, animations: 'disabled' });

  assert.equal(oauthLayout.logoBlendMode, 'difference', 'monochrome OAuth logos automatically contrast against light and dark backgrounds');

  await page.locator('#idx').evaluate((tree) => tree.select('ui-date-picker'));
  const date = page.locator('.component-page ui-date-picker');
  await date.evaluate((element) => element.show());
  await page.waitForFunction(() => document.querySelector('.component-page ui-date-picker')?.open === true);
  const dateGeometry = await date.evaluate((element) => {
    const rect = element.popoverElement.panel.getBoundingClientRect();
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
  });
  assert.ok(dateGeometry.width > 0 && dateGeometry.height > 0, 'date picker opens a visible calendar');
  assert.ok(dateGeometry.x >= 0 && dateGeometry.x + dateGeometry.width <= 1440, 'date picker stays inside the viewport');
  await date.evaluate((element) => element.hide());

  await page.locator('#idx').evaluate((tree) => tree.select('ui-date-range-picker'));
  const desktopRange = page.locator('.component-page ui-date-range-picker');
  const desktopRangeGeometry = await desktopRange.evaluate((element) => {
    const fields = element.fields.getBoundingClientRect();
    const start = element.startPicker.getBoundingClientRect();
    const end = element.endPicker.getBoundingClientRect();
    const startTrigger = element.startPicker.trigger.getBoundingClientRect();
    const endTrigger = element.endPicker.trigger.getBoundingClientRect();
    const separator = element.fields.querySelector('.ui-date-range__separator').getBoundingClientRect();
    return { fields: fields.width, start: start.width, end: end.width, startTrigger: startTrigger.width, endTrigger: endTrigger.width, separator: separator.width, sameRow: Math.abs(start.y - end.y) < 1 };
  });
  assert.ok(desktopRangeGeometry.sameRow, 'desktop range endpoints align on one row');
  assert.ok(desktopRangeGeometry.start >= 180 && desktopRangeGeometry.end >= 180, 'desktop range endpoints each have a usable width');
  assert.ok(desktopRangeGeometry.startTrigger >= desktopRangeGeometry.start - 1 && desktopRangeGeometry.endTrigger >= desktopRangeGeometry.end - 1, 'desktop date triggers fill their endpoint controls');
  await page.screenshot({ path: resolve(output, 'date-range-desktop.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-time-picker'));
  const time = page.locator('.component-page ui-time-picker');
  await time.evaluate((element) => element.show());
  const dial = page.locator('[data-ui-floating-layer] .ui-time-dial').last();
  await dial.waitFor({ state: 'visible' });
  const dialBox = await dial.boundingBox();
  assert.ok(dialBox && dialBox.width > 180 && Math.abs(dialBox.width - dialBox.height) < 1, 'analog dial is circular and fits desktop');
  await page.screenshot({ path: resolve(output, 'analog-time-picker-desktop.png'), fullPage: true, animations: 'disabled' });
  await time.evaluate((element) => element.hide());

  await page.locator('#idx').evaluate((tree) => tree.select('ui-tree-view'));
  const componentTree = page.locator('.component-page ui-tree-view');
  assert.equal(await componentTree.evaluate((element) => element.visibleNodes().length), 5);
  assert.doesNotMatch(await componentTree.innerText(), /\b(?:null|undefined)\b/i);

  await page.locator('#idx').evaluate((tree) => tree.select('ui-split-panel'));
  assert.equal(await page.locator('.component-page ui-split-panel').count(), 1, 'the split-panel component remains in the catalogue');
  assert.equal(await page.locator('.browser-shell > ui-split-panel').count(), 0, 'the app shell remains fixed');

  await page.locator('ui-button[icon="sun"]').first().click();
  await page.waitForFunction(() => document.documentElement.getAttribute('data-ui-theme') === 'light');
  await page.mouse.move(900, 700);
  await page.waitForTimeout(180);
  await page.screenshot({ path: resolve(output, 'browser-light.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-copy-button'));
  const copyLight = await page.locator('.component-page ui-copy-button').evaluate((element) => ({
    color: getComputedStyle(element.button).color,
    background: getComputedStyle(element.button).backgroundColor
  }));
  assert.notEqual(copyLight.color, copyDark.color, 'copy button text adapts to the light theme');
  assert.equal(copyLight.background, 'rgba(0, 0, 0, 0)', 'copy button remains transparent in the light theme');
  await page.screenshot({ path: resolve(output, 'copy-button-light.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-progress-ring'));
  const progressLight = await page.locator('.component-page ui-progress-ring').evaluate((element) => ({
    text: getComputedStyle(element).color,
    track: getComputedStyle(element.querySelector('.ui-progress-ring__track')).backgroundImage
  }));
  assert.notEqual(progressLight.text, copyDark.color, 'progress ring adapts its foreground to the light theme');
  assert.ok(progressLight.track.includes('conic-gradient'), 'progress ring retains its theme-aware track in light mode');
  await page.screenshot({ path: resolve(output, 'progress-ring-light.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-breadcrumbs'));
  await page.screenshot({ path: resolve(output, 'breadcrumbs-light.png'), fullPage: true, animations: 'disabled' });


  await page.locator('#idx').evaluate((tree) => tree.select('ui-calendar'));
  const lightCalendar = await page.locator('.component-page ui-calendar .ui-calendar__day.is-selected').evaluate((element) => getComputedStyle(element).backgroundColor);
  assert.notEqual(lightCalendar, 'rgba(0, 0, 0, 0)', 'calendar selection has a visible theme-aware surface');
  await page.screenshot({ path: resolve(output, 'calendar-light.png'), fullPage: true, animations: 'disabled' });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#idx').evaluate((tree) => tree.select('ui-date-picker'));
  const singleDate = page.locator('.component-page ui-date-picker');
  const singleDateBounds = await singleDate.boundingBox();
  assert.ok(singleDateBounds && singleDateBounds.width > 0 && singleDateBounds.width <= 280, 'single date picker keeps a usable width on mobile');
  await singleDate.evaluate((element) => element.show());
  const singleCalendar = await page.locator('.ui-date-calendar').boundingBox();
  assert.ok(singleCalendar && singleCalendar.x >= 0 && singleCalendar.x + singleCalendar.width <= 390, 'single date calendar stays within the mobile viewport');
  await page.screenshot({ path: resolve(output, 'date-picker-mobile.png'), fullPage: true, animations: 'disabled' });

  await page.locator('#idx').evaluate((tree) => tree.select('ui-date-range-picker'));
  const rangeElement = page.locator('.component-page ui-date-range-picker');
  const rangeLayout = await rangeElement.evaluate((element) => {
    const start = element.startPicker.getBoundingClientRect();
    const end = element.endPicker.getBoundingClientRect();
    const fields = element.fields.getBoundingClientRect();
    const startTrigger = element.startPicker.trigger.getBoundingClientRect();
    const endTrigger = element.endPicker.trigger.getBoundingClientRect();
    const startPopover = element.startPicker.popoverElement.getBoundingClientRect();
    const endPopover = element.endPicker.popoverElement.getBoundingClientRect();
    return {
      start: { x: start.x, y: start.y, width: start.width },
      end: { x: end.x, y: end.y, width: end.width },
      fields: { x: fields.x, width: fields.width },
      startTrigger: { width: startTrigger.width, right: startTrigger.right },
      endTrigger: { width: endTrigger.width, right: endTrigger.right },
      startPopover: { width: startPopover.width },
      endPopover: { width: endPopover.width }
    };
  });
  assert.ok(rangeLayout.start.width >= 220 && rangeLayout.end.width >= 220, 'stacked date range endpoints remain comfortably wide on mobile');
  assert.ok(rangeLayout.end.y > rangeLayout.start.y, 'date range endpoints stack instead of squishing on mobile');
  assert.ok(rangeLayout.start.x >= rangeLayout.fields.x && rangeLayout.end.x + rangeLayout.end.width <= rangeLayout.fields.x + rangeLayout.fields.width, 'date range endpoints stay inside their container');
  assert.ok(rangeLayout.startTrigger.width >= rangeLayout.start.width - 1 && rangeLayout.endTrigger.width >= rangeLayout.end.width - 1, 'date triggers fill their endpoint controls');
  assert.ok(rangeLayout.startPopover.width >= rangeLayout.start.width - 1 && rangeLayout.endPopover.width >= rangeLayout.end.width - 1, 'nested date popovers do not collapse inside the range grid');
  await page.screenshot({ path: resolve(output, 'date-range-mobile.png'), fullPage: true, animations: 'disabled' });

  await page.setViewportSize({ width: 1440, height: 960 });
  await page.locator('#idx').evaluate((tree) => tree.select('ui-kanban'));
  const kanbanSurface = await page.locator('.component-page .ui-kanban__column').first().evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    border: getComputedStyle(element).borderTopWidth
  }));
  const kanbanCard = await page.locator('.component-page .ui-kanban__card').first().evaluate((element) => ({
    background: getComputedStyle(element).backgroundColor,
    border: getComputedStyle(element).borderTopWidth
  }));
  assert.equal(kanbanSurface.background, 'rgba(0, 0, 0, 0)', 'Kanban columns stay transparent');
  assert.equal(kanbanCard.background, 'rgba(0, 0, 0, 0)', 'Kanban cards stay transparent');
  assert.equal(kanbanSurface.border, '0px', 'Kanban columns avoid heavy card-like outlines');
  assert.equal(kanbanCard.border, '0px', 'Kanban cards use a clean, borderless surface');
  await page.screenshot({ path: resolve(output, 'kanban-light.png'), fullPage: true, animations: 'disabled' });

  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce'
  });
  const mobile = await mobileContext.newPage();
  mobile.on('pageerror', (error) => errors.push(error.stack || error.message));
  await mobile.goto('http://127.0.0.1:' + address.port + '/index.html', { waitUntil: 'domcontentloaded' });
  await mobile.waitForSelector('.landing');
  await mobile.waitForFunction(() => document.querySelector('#idx')?.data?.length >= 5);

  const mobileInitial = await mobile.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    page: document.documentElement.scrollWidth,
    sidebarOpen: document.querySelector('#sidebar').classList.contains('is-open'),
    stage: document.querySelector('#stage').getBoundingClientRect().toJSON()
  }));
  assert.ok(mobileInitial.page <= mobileInitial.viewport + 1, 'mobile welcome page has no horizontal overflow');
  assert.equal(mobileInitial.sidebarOpen, false, 'mobile navigation starts closed');
  assert.equal(mobileInitial.stage.width, 390, 'the stage fills the mobile width');
  await mobile.screenshot({ path: resolve(output, 'browser-home-mobile.png'), fullPage: true, animations: 'disabled' });

  await mobile.locator('#mobile-menu').click();
  assert.equal(await mobile.locator('#sidebar').evaluate((element) => element.classList.contains('is-open')), true);
  await mobile.screenshot({ path: resolve(output, 'browser-navigation-mobile.png'), fullPage: true, animations: 'disabled' });
  await mobile.locator('#idx').evaluate((tree) => tree.select('ui-input'));
  await mobile.waitForSelector('.component-page h1');
  assert.equal(await mobile.locator('#sidebar').evaluate((element) => element.classList.contains('is-open')), false, 'selecting a component closes mobile navigation');
  const mobilePageWidth = await mobile.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(mobilePageWidth <= 391, 'component preview has no mobile horizontal overflow');
  await mobile.screenshot({ path: resolve(output, 'component-preview-mobile.png'), fullPage: true, animations: 'disabled' });

  await mobile.locator('#mobile-menu').click();
  await mobile.mouse.click(360, 400);
  assert.equal(await mobile.locator('#sidebar').evaluate((element) => element.classList.contains('is-open')), false, 'backdrop closes mobile navigation');

  await mobile.setViewportSize({ width: 320, height: 640 });
  const narrowLayout = await mobile.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    stage: document.querySelector('#stage').getBoundingClientRect().width
  }));
  assert.ok(narrowLayout.document <= narrowLayout.viewport + 1, '320px layout has no horizontal overflow');
  assert.equal(narrowLayout.stage, 320, 'the stage adapts to a 320px viewport');
  const reducedTransition = await mobile.locator('#mobile-menu').evaluate((element) => getComputedStyle(element).transitionDuration);
  assert.ok(Number.parseFloat(reducedTransition) <= 0.001, 'reduced-motion mode removes meaningful control transition duration');

  const menuBounds = await mobile.locator('#mobile-menu').boundingBox();
  await mobile.touchscreen.tap(menuBounds.x + menuBounds.width / 2, menuBounds.y + menuBounds.height / 2);
  assert.equal(await mobile.locator('#sidebar').evaluate((element) => element.classList.contains('is-open')), true, 'touch opens navigation at a narrow viewport');
  const backdropBounds = await mobile.locator('#mobile-overlay').boundingBox();
  await mobile.touchscreen.tap(backdropBounds.x + backdropBounds.width / 2, backdropBounds.y + backdropBounds.height / 2);
  assert.equal(await mobile.locator('#sidebar').evaluate((element) => element.classList.contains('is-open')), false, 'touch on the backdrop closes navigation');
  await mobile.locator('#idx').evaluate((tree) => tree.select('ui-input'));
  const narrowComponentWidth = await mobile.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(narrowComponentWidth <= 321, 'component preview has no overflow at 320px');

  assert.deepEqual(errors, [], 'no uncaught browser errors');
  console.log('Playwright visual checks passed. Screenshots saved to test-results/visual/.');
} finally {
  await browser.close();
  await new Promise((resolvePromise) => server.close(resolvePromise));
}
