import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

for (const file of ['index.html', 'admin.html', 'review.html', 'services.html', 'tfp-booking.html', 'faq.html']) {
    const html = readFileSync(file, 'utf8');
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)]
        .filter(([, attrs]) => !/\bsrc\s*=/.test(attrs) && !/\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs));
    for (const [, , source] of scripts) {
        const result = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: source, encoding: 'utf8' });
        if (result.status !== 0) throw new Error(`${file}: ${result.stderr}`);
    }
    console.log(`${file}: ${scripts.length} inline scripts parse`);
}
for (const file of ['server.js', 'reviews-manager.js', 'review-render-utils.js', 'tests/reviews.test.js']) {
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(`${file}: ${result.stderr}`);
    console.log(`${file}: parses`);
}
