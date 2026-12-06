import { describe, expect, it } from 'vitest';
import { getProduct } from '../app/products/data';

describe('Microsoft Store links', () => {
  it('PinchPDF links to its Store listing, as a web page and as a Store app deep link', () => {
    const store = getProduct('pinchpdf')?.store;
    expect(store?.url).toBe('https://apps.microsoft.com/detail/9MV4LC02DKKF');
    expect(store?.deepLink).toBe('ms-windows-store://pdp/?productid=9MV4LC02DKKF');
  });

  it('uses the same Store product id in both links', () => {
    const store = getProduct('pinchpdf')?.store;
    expect(store?.url.split('/').pop()).toBe(new URL(store?.deepLink ?? '').searchParams.get('productid'));
  });

  it('shows no Store button for a product without a listing yet', () => {
    expect(getProduct('nodupe')?.store).toBeUndefined();
  });
});
