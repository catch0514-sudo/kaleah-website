'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, ShoppingBag, ExternalLink } from 'lucide-react';
import {
  categories,
  platforms,
  subCategories,
  getProductsByCategory,
} from '@/lib/products';

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const param = searchParams.get('category');
  // URL 参数为唯一数据源：首页/页脚 ?category= 链接与 Tab 切换共用
  const activeCategory = categories.some((c) => c.id === param) ? (param as string) : 'tea-oil';

  const changeCategory = (id: string) => {
    router.replace(`/products?category=${id}`, { scroll: false });
  };

  const productMap = getProductsByCategory();
  const currentProducts = productMap[activeCategory] || [];

  // 按子分类分组产品
  const groupedProducts = currentProducts.reduce((acc, product) => {
    const subCat = product.subCategory;
    if (!acc[subCat]) {
      acc[subCat] = [];
    }
    acc[subCat].push(product);
    return acc;
  }, {} as Record<string, typeof currentProducts>);

  return (
    <div className="flex flex-col">
      {/* Platform Links Section */}
      <section className="bg-gradient-to-r from-green-50 via-emerald-50 to-green-50 border-b border-green-100">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-sm font-semibold text-green-700 whitespace-nowrap mr-2">
              <ShoppingBag className="inline-block h-4 w-4 mr-1" />
              官方购物平台
            </span>
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 px-5 py-3 rounded-xl border-2 border-green-200 bg-white hover:border-green-500 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="text-xl">{platform.icon}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-green-700 transition-colors">
                  {platform.name}
                </span>
                <ExternalLink className="h-3 w-3 text-gray-400 group-hover:text-green-600 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative h-[350px] overflow-hidden">
        {/* Background Gradient - 自然色调 */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/90 via-green-800/85 to-emerald-900/90"></div>

        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500"
          style={{
            backgroundImage: `url('${categoryBackgrounds[activeCategory]}')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 via-transparent to-emerald-900/50"></div>

        {/* Decorative Elements - 自然纹理 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9nPjwvc3ZnPg==')]"></div>
        </div>

        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl text-white space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              产品中心
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              三大品类，源自全球优质原产地
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Category Tabs */}
          <div className="mb-12">
            <Tabs
              value={activeCategory}
              onValueChange={changeCategory}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3 h-auto p-1 bg-gray-100">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm py-6"
                  >
                    <div className="flex flex-col items-center space-y-2">
                      <span className="text-3xl">{category.icon}</span>
                      <span className="text-sm font-medium">{category.name}</span>
                      <span className="text-xs text-gray-500">{category.count}</span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Products by SubCategory */}
          <div className="space-y-16">
            {subCategories[activeCategory]?.map((sub) => {
              const subProducts = groupedProducts[sub.id] || [];
              if (subProducts.length === 0) return null;

              return (
                <div key={sub.id} className="space-y-8">
                  {/* SubCategory Title */}
                  <div className="text-center space-y-3">
                    <h2 className="text-4xl font-bold text-gray-900">{sub.name}</h2>
                    <p className="text-lg text-gray-600">{sub.subtitle}</p>
                    <div className="w-24 h-1 bg-green-600 mx-auto"></div>
                  </div>

                  {/* Products Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {subProducts.map((product) => (
                      <Card
                        key={product.id}
                        className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-green-500"
                      >
                        <CardContent className="p-0">
                          {/* Product Image */}
                          <div className="relative aspect-square overflow-hidden bg-gray-50">
                            <div
                              className="absolute inset-0 bg-contain bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                              style={{ backgroundImage: `url('${product.image}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>

                            {/* Category Badge */}
                            <Badge className="absolute top-4 left-4 bg-green-600">
                              {product.category}
                            </Badge>
                          </div>

                          {/* Product Info */}
                          <div className="p-6 space-y-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                                  {product.name}
                                </h3>
                                <p className="text-sm text-gray-500">{product.specs}</p>
                              </div>
                              <span className="text-xl font-bold text-green-600">
                                {product.price}
                              </span>
                            </div>

                            <p className="text-sm text-gray-600 leading-relaxed">
                              {product.description}
                            </p>

                            {/* Features */}
                            <div className="flex flex-wrap gap-2">
                              {product.features.map((feature, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs border-gray-300 text-gray-600"
                                >
                                  {feature}
                                </Badge>
                              ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col space-y-3 pt-4">
                              <Link href={`/products/${product.id}`} className="w-full">
                                <Button
                                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                                >
                                  <ShoppingBag className="mr-2 h-4 w-4" />
                                  查看详情
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {currentProducts.length === 0 && (
            <div className="text-center py-20">
              <Package className="h-24 w-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-600 mb-3">暂无产品</h3>
              <p className="text-gray-500">该分类下暂无产品，请选择其他分类</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              需要批量采购或商务合作？
            </h2>
            <p className="text-lg text-gray-600">
              我们为企业和机构提供专业的批量采购服务和商务合作方案
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                  联系我们
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const categoryBackgrounds: Record<string, string> = {
  'tea-oil': '/images/products/tea-oil.png',
  'tea-cake': '/images/products/tea-cake.png',
  'grain': '/images/products/rice.png',
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-green-600"></div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}