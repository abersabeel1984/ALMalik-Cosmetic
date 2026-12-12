import React from 'react';

// استبدل هذا الرابط برابط API الخاص بمتجرك
const API_URL = 'https://api.example.com/products';

async function getProducts() {
  try {
    const res = await fetch(API_URL, { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }
    return res.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export const dynamic = 'force-dynamic';

export default async function Page() {
  const products = await getProducts();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">كينج كوزمتكس</h1>
    </div>
  );
}