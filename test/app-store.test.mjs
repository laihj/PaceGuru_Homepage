import assert from 'node:assert/strict';
import test from 'node:test';
import { APP_STORE_PROVIDER_TOKEN, getAppStoreUrl } from '../src/lib/app-store.js';

test('builds official Apple campaign URL with default pt=511549 and ct', () => {
  const originalPt = process.env.NEXT_PUBLIC_APP_STORE_PT;
  delete process.env.NEXT_PUBLIC_APP_STORE_PT;

  try {
    assert.equal(APP_STORE_PROVIDER_TOKEN, '511549');
    assert.equal(
      getAppStoreUrl({ locale: 'en', placement: 'homepage' }),
      'https://apps.apple.com/app/apple-store/id6468926049?pt=511549&ct=homepage&mt=8',
    );
    assert.equal(
      getAppStoreUrl({ locale: 'zh', placement: 'hanson-plan' }),
      'https://apps.apple.com/app/apple-store/id6468926049?pt=511549&ct=hanson-plan&mt=8',
    );
    assert.equal(
      getAppStoreUrl({ locale: 'ja', placement: 'vdot-calculator' }),
      'https://apps.apple.com/app/apple-store/id6468926049?pt=511549&ct=vdot-calculator&mt=8',
    );
  } finally {
    if (originalPt !== undefined) {
      process.env.NEXT_PUBLIC_APP_STORE_PT = originalPt;
    }
  }
});

test('allows overriding or omitting pt via providerToken', () => {
  assert.equal(
    getAppStoreUrl({ placement: 'landing-hero', providerToken: '999999' }),
    'https://apps.apple.com/app/apple-store/id6468926049?pt=999999&ct=landing-hero&mt=8',
  );
  assert.equal(
    getAppStoreUrl({ placement: 'landing-hero', providerToken: '   ' }),
    'https://apps.apple.com/app/apple-store/id6468926049?ct=landing-hero&mt=8',
  );
});
