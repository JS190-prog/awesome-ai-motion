#!/usr/bin/env node
import { launchChromium, loadPlaywright, openScene, startServer, targets } from './render.mjs';

async function capture(browser, target, url, reverse) {
  const { page, dur, errors } = await openScene(browser, target, url);
  try {
    const times = [0.12, 0.5, 0.88].map(fraction => dur * fraction);
    const frames = Array(times.length);
    const order = reverse ? [2, 1, 0] : [0, 1, 2];
    for (const i of order) {
      await page.evaluate(t => window.__seek(t), times[i]);
      frames[i] = await page.screenshot({ type: 'png' });
    }
    if (errors.length) throw new Error(errors.join(' | '));
    return frames;
  } finally {
    await page.close();
  }
}

async function main() {
  const inputs = process.argv.slice(2);
  if (inputs.includes('--help') || inputs.includes('-h')) {
    console.log('Usage: node scripts/check-determinism.mjs [effects/<slug> | recipes/<slug> ...]');
    return;
  }
  const list = targets({ inputs });
  const { chromium } = await loadPlaywright();
  const { server, url } = await startServer(list, {});
  let browser;
  let failures = 0;
  try {
    browser = await launchChromium(chromium);
    for (const [id, target] of list.entries()) {
      try {
        const source = `${url}/inputs/${id}/index.html`;
        const forward = await capture(browser, target, source, false);
        const reverse = await capture(browser, target, source, true);
        const mismatches = ['early', 'middle', 'settled'].filter((_, i) => !forward[i].equals(reverse[i]));
        if (mismatches.length) throw new Error(`different frames: ${mismatches.join(', ')}`);
      } catch (error) {
        failures++;
        console.error(`FAIL ${target.label}: ${error.message.split('\n')[0]}`);
      }
    }
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
  console.log(`Determinism: ${list.length} scenes, ${failures} failures`);
  if (failures) process.exitCode = 1;
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
