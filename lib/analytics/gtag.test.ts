import test from 'node:test';
import assert from 'node:assert/strict';
import { createGtag } from './gtag';

test('gtag pushes a native Arguments object, not a plain array', () => {
  const dataLayer: unknown[] = [];
  const gtag = createGtag(dataLayer);

  gtag('consent', 'default', { analytics_storage: 'denied' });
  gtag('config', 'G-0HDKNVKMG5', { send_page_view: false });
  gtag('event', 'page_view', { page_path: '/' });

  assert.equal(dataLayer.length, 3);
  for (const entry of dataLayer) {
    // gtag.js silently ignores plain arrays; commands must arrive as
    // [object Arguments] or no hit is ever collected.
    assert.equal(Array.isArray(entry), false);
    assert.equal(Object.prototype.toString.call(entry), '[object Arguments]');
  }

  const config = dataLayer[1] as IArguments;
  assert.equal(config[0], 'config');
  assert.equal(config[1], 'G-0HDKNVKMG5');
});
