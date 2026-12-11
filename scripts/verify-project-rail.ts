import assert from 'node:assert/strict';
import { chromium } from 'playwright';

// Run against a local dev/production server; no assistant/model requests are needed.
async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      for (const width of [375, 768, 1024, 1200, 1215, 1280, 1428, 1440, 1441, 1600, 1920, 2048]) {
        const page = await browser.newPage({ viewport: { width, height: 1200 }, reducedMotion });
        try {
          await page.goto(process.env.PROJECT_RAIL_URL ?? 'http://127.0.0.1:3000');
          await page.evaluate(() => document.fonts.ready);
          await page.waitForTimeout(800);
          const cardEdges = () => page.locator('.portfolio-landing-project-card-wrap button').evaluateAll((cards) => {
            const rects = cards.map((card) => card.getBoundingClientRect());
            return { first: rects[0].left, last: rects.at(-1)!.right };
          });
          const collapsed = await cardEdges();
          const fanTransforms = () => page.locator('.portfolio-landing-project-card-wrap')
            .evaluateAll((cards) => cards.map((card) => getComputedStyle(card).transform));
          const collapsedTransforms = await fanTransforms();
          const hasFan = width >= 1200 && reducedMotion === 'no-preference';
          assert.equal(await page.getByRole('button', { name: /Прокрутить проекты/ }).count(), 0);
          if (hasFan) {
            assert.ok(collapsedTransforms.every((value) => value !== 'none'));
            assert.ok(collapsed.first >= 0 && collapsed.last <= width, `${width}px: all cards fit in the fan`);
          } else {
            assert.ok(collapsedTransforms.every((value) => value === 'none'));
          }
          await page.getByRole('heading', { name: 'Кейсы', exact: true }).hover();
          await page.waitForTimeout(800);
          const expanded = await cardEdges();
          if (hasFan) {
            assert.ok(expanded.last - expanded.first > collapsed.last - collapsed.first + 300,
              `${width}px: hover opens the overlapping fan into a row`);
            assert.ok((await fanTransforms()).every((value) => value === 'matrix(1, 0, 0, 1, 0, 0)'));
          }
          if (width >= 1920) {
            assert.ok(Math.abs(expanded.first - (width - expanded.last)) <= 1,
              `${width}px: expanded row must be centered: ${JSON.stringify(expanded)}`);
            assert.ok(expanded.first >= 24 && expanded.last <= width - 24,
              `${width}px: all six cards must fit`);
            if (reducedMotion === 'no-preference') {
              assert.ok(expanded.first < collapsed.first - 100 && expanded.last > collapsed.last + 100,
                `${width}px: fan must expand both left and right`);
            }
          }
          // Larger text must grow the rail, not get clipped by a fixed desktop height.
          await page.locator('.portfolio-landing-project-card-wrap p').evaluateAll((elements) => {
            elements.forEach((element) => { (element as HTMLElement).style.fontSize = '18px'; });
          });
          const rail = page.locator('.portfolio-landing-project-rail');
          const measure = () => rail.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            const cards = [...element.querySelectorAll('button')].map((card) => card.getBoundingClientRect());
            return {
              left: rect.left, right: rect.right,
              topRoom: Math.min(...cards.map((card) => card.top - rect.top)),
              bottomRoom: Math.min(...cards.map((card) => rect.bottom - card.bottom)),
              lastRight: cards.at(-1)!.right,
              pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
            };
          });
          const label = `${width}px / ${reducedMotion}`;
          const initial = await measure();
          assert.ok(Math.abs(initial.left) <= 1 && Math.abs(initial.right - width) <= 1,
            `${label}: rail must reach viewport edges, got ${initial.left}..${initial.right}`);
          assert.ok(initial.topRoom >= 4 && initial.bottomRoom >= 24,
            `${label}: cards and shadows must fit vertically: ${JSON.stringify(initial)}`);
          assert.equal(initial.pageOverflow, false, `${label}: no horizontal page overflow`);
          await rail.evaluate((element) => { element.scrollLeft = element.scrollWidth; });
          await page.waitForTimeout(100);
          const end = await measure();
          assert.ok(end.lastRight <= width - 15 && end.lastRight >= 270,
            `${label}: last card must be fully reachable: ${end.lastRight}`);
          if (hasFan) {
            await page.getByRole('heading', { name: 'Где работал', exact: true }).hover();
            await page.waitForTimeout(800);
            assert.equal(await rail.evaluate((element) => element.scrollLeft), 0, `${label}: fan resets on exit`);
            assert.deepEqual(await fanTransforms(), collapsedTransforms,
              `${label}: fan returns to its original transforms`);
          }
          console.log(`project rail OK: ${label}`);
        } finally {
          await page.close();
        }
      }
    }
    // Resize an already mounted/expanded row: no reload or hover reset required.
    const page = await browser.newPage({ viewport: { width: 1920, height: 1200 } });
    try {
      await page.goto(process.env.PROJECT_RAIL_URL ?? 'http://127.0.0.1:3000');
      await page.getByRole('heading', { name: 'Кейсы', exact: true }).hover();
      await page.waitForTimeout(800);
      const rail = page.locator('.portfolio-landing-project-rail');
      const hasOverflow = () => rail.evaluate((element) => element.scrollWidth > element.clientWidth + 1);
      assert.equal(await hasOverflow(), false);
      await page.setViewportSize({ width: 1600, height: 1200 });
      await page.waitForTimeout(800);
      assert.equal(await hasOverflow(), true, 'Resize must allow scrolling when the row overflows');
      await page.setViewportSize({ width: 1920, height: 1200 });
      await page.waitForTimeout(800);
      assert.equal(await hasOverflow(), false, 'The row must fit again after widening the viewport');
      console.log('project rail live resize OK');
    } finally { await page.close(); }
  } finally {
    await browser.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
