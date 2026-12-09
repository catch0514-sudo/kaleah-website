'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ShoppingBag, ExternalLink, Package, Truck, Shield } from 'lucide-react';
import { getProductById } from '@/lib/products';

function ProductDetailContent() {
  const params = useParams();
  const router = useRouter();

  const productId = parseInt(params.id as string);
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">产品不存在</h1>
          <Button onClick={() => router.push('/products')}>返回产品中心</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600">首页</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-green-600">产品中心</Link>
            <span>/</span>
            <Link href={`/products?category=${product.categorySlug}`} className="hover:text-green-600">{product.category}</Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden">
              <div
                className="w-full h-full bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${product.image}')` }}
              ></div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <Badge className="w-fit mb-4 bg-green-600">{product.category}</Badge>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-500 mb-4">{product.specs}</p>

              <div className="text-3xl font-bold text-green-600 mb-6">{product.price}</div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.features.map((feature, index) => (
                  <Badge key={index} variant="outline" className="border-green-600 text-green-600">
                    {feature}
                  </Badge>
                ))}
              </div>

              {/* Platform Links */}
              <div className="space-y-3 mb-8">
                <p className="text-sm font-medium text-gray-700">前往官方平台购买：</p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://shop319131029.taobao.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 border-orange-200 bg-orange-50 hover:bg-orange-100 hover:border-orange-400 transition-all"
                  >
                    <span className="text-lg">🛒</span>
                    <span className="text-sm font-medium text-orange-700">淘宝</span>
                    <ExternalLink className="h-3 w-3 text-orange-400" />
                  </a>
                  <a
                    href="https://mall.jd.com/index-16881159.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 border-red-200 bg-red-50 hover:bg-red-100 hover:border-red-400 transition-all"
                  >
                    <span className="text-lg">📦</span>
                    <span className="text-sm font-medium text-red-700">京东</span>
                    <ExternalLink className="h-3 w-3 text-red-400" />
                  </a>
                  <a
                    href="https://store.weixin.qq.com/shop/b/2XdPL0z1xPPQEUg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 border-green-200 bg-green-50 hover:bg-green-100 hover:border-green-400 transition-all"
                  >
                    <span className="text-lg">💬</span>
                    <span className="text-sm font-medium text-green-700">微信小店</span>
                    <ExternalLink className="h-3 w-3 text-green-400" />
                  </a>
                  <a
                    href="https://weidian.com/?userid=1629509615"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border-2 border-purple-200 bg-purple-50 hover:bg-purple-100 hover:border-purple-400 transition-all"
                  >
                    <span className="text-lg">🏪</span>
                    <span className="text-sm font-medium text-purple-700">微店</span>
                    <ExternalLink className="h-3 w-3 text-purple-400" />
                  </a>
                </div>
              </div>

              {/* Service Features */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="flex flex-col items-center text-center">
                  <Package className="h-6 w-6 text-green-600 mb-2" />
                  <span className="text-sm text-gray-600">正品保证</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Truck className="h-6 w-6 text-green-600 mb-2" />
                  <span className="text-sm text-gray-600">全国包邮</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Shield className="h-6 w-6 text-green-600 mb-2" />
                  <span className="text-sm text-gray-600">售后无忧</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Detail */}
          <div className="border-t p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">产品详情</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{product.detail}</p>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Button variant="outline" onClick={() => router.push('/products')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回产品中心
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return <ProductDetailContent />;
}