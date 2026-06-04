import { Product } from '../types/product'
type Enhancer = Omit<
  Product,
  'id' | 'category' | 'price' | 'description'
>;


export const storageKey = 'premium-pdp-cart';

export const enhancer: Record<number, Enhancer> = {
  brand: 'Northline Supply',
  name: 'Summit Shell Jacket',
  salePrice: 89.99,
  defaultColorId: 'forest' as const,
  defaultSizeId: 'm' as const,
  colors: [
    {
      id: 'forest',
      label: 'Forest',
      hex: '#556b57',
      gallery: [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80'
      ]
    },
    {
      id: 'sand',
      label: 'Sand',
      hex: '#cbb79f',
      gallery: [
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80'
      ]
    }
  ],
  variants: [
    { sku: 'SUM-FOREST-S', colorId: 'forest', sizeId: 's', stock: 0 },
    { sku: 'SUM-FOREST-M', colorId: 'forest', sizeId: 'm', stock: 2 },
    { sku: 'SUM-FOREST-L', colorId: 'forest', sizeId: 'l', stock: 8 },
    { sku: 'SUM-FOREST-XL', colorId: 'forest', sizeId: 'xl', stock: 1 },
    { sku: 'SUM-SAND-S', colorId: 'sand', sizeId: 's', stock: 3 },
    { sku: 'SUM-SAND-M', colorId: 'sand', sizeId: 'm', stock: 0 },
    { sku: 'SUM-SAND-L', colorId: 'sand', sizeId: 'l', stock: 4 },
    { sku: 'SUM-SAND-XL', colorId: 'sand', sizeId: 'xl', stock: 2 }
  ],
  specs: [
    { key: 'Material', value: 'Recycled nylon ripstop' },
    { key: 'Waterproofing', value: '10,000 mm membrane' },
    { key: 'Weight', value: '480 g' },
    { key: 'Fit', value: 'Regular fit' }
  ],
  reviews: [
    { id: '1', author: 'Ava K.', rating: 5, title: 'Built for wet weekends', body: 'Lightweight, protective, and easy to pack.', date: '2026-04-12' },
    { id: '2', author: 'Rohan P.', rating: 4, title: 'Solid shell', body: 'Comfortable layering piece with good weather resistance.', date: '2026-03-28' },
    { id: '3', author: 'Mina S.', rating: 5, title: 'Good fit for layering', body: 'Enough room for a fleece without feeling bulky.', date: '2026-02-14' }
  ]
};