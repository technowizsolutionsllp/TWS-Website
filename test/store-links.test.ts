import { describe, expect, it } from 'vitest';
import { getProduct } from '../app/products/data';

describe('Microsoft Store links', () => {
  it('PinchPDF links to its Store listing, as a web page and as a Store app deep link', () => {
    const store = getProduct('pinchpdf')?.store;
    expect(store?.url).toBe('https://apps.microsoft.com/detail/9MV4LC02DKKF');
    expect(store?.deepLink).toBe('ms-windows-store://pdp/?productid=9MV4LC02DKKF');
  });

  it('NoDupe links to its Store listing, as a web page and as a Store app deep link', () => {
    const store = getProduct('nodupe')?.store;
    expect(store?.url).toBe('https://apps.microsoft.com/detail/9N99SWHGMPCZ');
    expect(store?.deepLink).toBe('ms-windows-store://pdp/?productid=9N99SWHGMPCZ');
  });

  it.each(['pinchpdf', 'nodupe'])('%s uses the same Store product id in both links', (slug) => {
    const store = getProduct(slug)?.store;
    expect(store?.url.split('/').pop()).toBe(new URL(store?.deepLink ?? '').searchParams.get('productid'));
  });
});
