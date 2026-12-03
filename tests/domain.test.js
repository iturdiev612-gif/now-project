import test from 'node:test';
import assert from 'node:assert/strict';
import { createInquiry, estimateScope, normalizeConfig, validateBrief } from '../src/lib/domain.js';
import { content } from '../src/content.js';

test('invalid stored preferences fall back to a usable configuration', () => {
  assert.deepEqual(normalizeConfig(null), { niche: 0, format: 0, features: [2] });
  assert.deepEqual(normalizeConfig({ niche: 9, format: '1', features: [2, 2, -1, '0', 3] }), {
    niche: 0, format: 0, features: [2, 3],
  });
});

test('larger scope cannot reduce the estimated development timeline', () => {
  const landing = estimateScope({ format: 0, features: [] });
  const website = estimateScope({ format: 1, features: [] });
  const complex = estimateScope({ format: 1, features: [0, 1, 2, 3] });
  assert.ok(website.minimum > landing.minimum);
  assert.ok(complex.minimum > website.minimum);
  assert.ok(complex.maximum > complex.minimum);
});

test('inquiries accept the three supported contact channels', () => {
  for (const contact of ['client@example.com', '@testclient', '+996 999 42 54 53']) {
    assert.deepEqual(validateBrief({ name: 'Client', contact, brief: 'Build a website with a retail catalog.' }), {
      name: false, contact: false, brief: false,
    });
  }
});

test('incomplete or malformed inquiries are rejected', () => {
  assert.deepEqual(validateBrief({ name: ' ', contact: 'not-a-contact', brief: 'short' }), {
    name: true, contact: true, brief: true,
  });
});

test('the WhatsApp message preserves the customer brief and selected features', () => {
  const message = createInquiry({ name: ' Aida ', contact: '@testclient', brief: 'Retail catalog & <custom> UI' }, {
    niche: 1, format: 1, features: [0, 1],
  }, content.en);
  assert.ok(message.includes('Your name: Aida'));
  assert.ok(message.includes('Shopping mall'));
  assert.ok(message.includes('Catalog / directory, Map / filters'));
  assert.ok(message.endsWith('Retail catalog & <custom> UI'));
});

test('all three languages have the same complete set of translation keys', () => {
  const keys = Object.keys(content.ru).sort();
  for (const locale of ['ky', 'en']) assert.deepEqual(Object.keys(content[locale]).sort(), keys);
});
