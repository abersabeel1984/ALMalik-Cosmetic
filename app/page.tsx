importimport { wixClient } from '@/lib/wix';

export const dynamic = 'force-dynamic';

async function getProducts() {
  try {
    const response = await wixClient.products.queryProducts().find();
    return response.items;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function Page() {
  const products = await getProducts();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">منتجات متجرنا</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.price?.price} {product.price?.currency}</p>
          </div>
        ))}
      </div>
    </div>
  );
}