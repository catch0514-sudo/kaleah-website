// 统一产品数据源
// 产品列表页 (/products) 与产品详情页 (/products/[id]) 共用此数据，保证数据一致。

export interface Product {
  id: number;
  name: string;
  category: string;
  categorySlug: 'tea-oil' | 'tea-cake' | 'grain';
  subCategory: string;
  price: string;
  priceNumber: number;
  specs: string;
  description: string;
  features: string[];
  image: string;
  detail: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: string;
}

export const categories: Category[] = [
  { id: 'tea-oil', name: '精品山茶油', icon: '🌿', count: '6个规格' },
  { id: 'tea-cake', name: '特色茶点', icon: '🥧', count: '9种规格' },
  { id: 'grain', name: '东北粮品', icon: '🌾', count: '5种规格' },
];

// 平台购物链接
export const platforms = [
  { name: '淘宝', icon: '🛒', url: 'https://shop319131029.taobao.com/', color: 'from-orange-500 to-orange-600' },
  { name: '京东', icon: '📦', url: 'https://mall.jd.com/index-16881159.html', color: 'from-red-500 to-red-600' },
  { name: '抖音小店', icon: '🎵', url: 'https://haohuo.jinritemai.com/ecommerce/trade/detail/index.html?id=3764168518711509475&origin_type=604', color: 'from-pink-500 to-pink-600' },
  { name: '微信视频号小店', icon: '💬', url: 'https://store.weixin.qq.com/shop/b/2XdPL0z1xPPQEUg', color: 'from-green-500 to-green-600' },
  { name: '微店', icon: '🏪', url: 'https://weidian.com/?userid=1629509615', color: 'from-purple-500 to-purple-600' },
];

// 子分类配置
export const subCategories: Record<string, { id: string; name: string; subtitle: string }[]> = {
  'tea-oil': [{ id: 'all', name: '全部规格', subtitle: '六种包装，满足不同需求' }],
  'tea-cake': [
    { id: 'gift-box', name: '礼盒装', subtitle: '伴手礼佳品' },
    { id: 'normal-box', name: '休闲盒装', subtitle: '家庭分享' },
    { id: 'bag', name: '袋装', subtitle: '经济实惠' },
  ],
  'grain': [
    { id: 'rice', name: '大米', subtitle: '黑土地黄金水稻带' },
    { id: 'millet', name: '小米', subtitle: '古龙特色产区' },
  ],
};

// 统一产品数据（以实际产品规格为准）
const products: Product[] = [
  // ---- 精品山茶油 ----
  {
    id: 1,
    name: '三清山一级冷压榨山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 25.80',
    priceNumber: 25.8,
    specs: '100ml · 便携装',
    description: '小容量便携装，适合尝鲜或短期使用，一级冷压榨工艺',
    features: ['一级冷压榨', '未精炼', '富含维生素E', '便携设计'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/100.png',
    detail:
      '采用三清山优质油茶籽，通过一级冷压榨工艺精制而成。未经过精炼处理，最大程度保留了山茶油的天然营养成分，富含维生素E和不饱和脂肪酸。100ml便携装设计，适合外出携带或短期使用，是品尝纯正山茶油的理想选择。',
  },
  {
    id: 2,
    name: '三清山一级冷压榨山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 79.00',
    priceNumber: 79,
    specs: '500ml · 常规装',
    description: '采用一级冷压榨工艺，保留天然营养成分，未精炼，营养更丰富',
    features: ['一级冷压榨', '未精炼', '富含维生素E', '烟点高'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/500.png',
    detail:
      '500ml常规装是家庭日常烹饪的理想选择。采用三清山优质油茶籽，通过一级冷压榨工艺精制而成。高烟点特性使其适合多种烹饪方式，无论是凉拌、炒菜还是煎炸，都能为您的菜肴增添独特风味。',
  },
  {
    id: 3,
    name: '三清山有机山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 98.00',
    priceNumber: 98,
    specs: '500ml · 单瓶有机礼盒',
    description: '有机认证，精美礼盒包装，适合送礼或家庭珍藏',
    features: ['有机认证', '一级冷压榨', '精美礼盒', '营养保留'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/500++.png',
    detail:
      '获得有机认证的高端山茶油，从油茶树种植到生产全程严格把控，确保产品纯净无污染。精美礼盒包装，彰显品质，是商务馈赠、走亲访友的理想之选。',
  },
  {
    id: 4,
    name: '三清山有机山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 198.00',
    priceNumber: 198,
    specs: '500ml × 2 · 双瓶礼盒',
    description: '双瓶礼盒装，性价比更高，适合商务馈赠或家庭长期使用',
    features: ['双瓶装', '有机认证', '精美礼盒', '送礼佳选'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/500-2.png',
    detail:
      '双瓶礼盒装，性价比更高。两瓶500ml有机山茶油组合，满足家庭长期使用需求。精美的礼盒设计，也适合作为商务馈赠的佳品。',
  },
  {
    id: 5,
    name: '三清山一级冷压榨山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 98.00',
    priceNumber: 98,
    specs: '750ml · 大容量装',
    description: '大容量家庭装，适合厨房长期使用，经济实惠',
    features: ['一级冷压榨', '未精炼', '大容量装', '经济实惠'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/750.png',
    detail:
      '750ml大容量装，专为家庭厨房设计。经济实惠的同时，保证了一级冷压榨的高品质。适合日常烹饪使用，让全家人都能享受纯正山茶油的美味与健康。',
  },
  {
    id: 6,
    name: '三清山一级冷压榨山茶油',
    category: '精品山茶油',
    categorySlug: 'tea-oil',
    subCategory: 'all',
    price: '¥ 227.00',
    priceNumber: 227,
    specs: '2L · 特大装',
    description: '超大容量装，适合商业厨房或大家庭使用，性价比最高',
    features: ['一级冷压榨', '未精炼', '超大容量', '超高性价比'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Camillia%20oil/2L.png',
    detail:
      '2L超大容量装，性价比最高。适合商业厨房或大家庭长期使用，满足大用量需求。同样是采用一级冷压榨工艺，品质不打折，让每一道菜都充满山茶油的醇香。',
  },
  // ---- 特色茶点 · 礼盒装 ----
  {
    id: 10,
    name: '山茶油心茶饼 - 美庐秋桂',
    category: '特色茶点 · 礼盒装',
    categorySlug: 'tea-cake',
    subCategory: 'gift-box',
    price: '¥ 32.80',
    priceNumber: 32.8,
    specs: '200g · 桂花味',
    description: '礼盒装，使用自产山茶油制作，传统工艺，桂花香味浓郁',
    features: ['礼盒包装', '桂花味', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/LH1.jpg',
    detail:
      '山茶油心茶饼采用自产一级冷压榨山茶油制作，传承百年工艺。美庐秋桂口味，以优质桂花入馅，香气扑鼻，口感酥脆，是品茗佐茶的绝佳伴侣。精美礼盒包装，送礼自用两相宜。',
  },
  {
    id: 11,
    name: '山茶油心茶饼 - 龙崖椒香',
    category: '特色茶点 · 礼盒装',
    categorySlug: 'tea-cake',
    subCategory: 'gift-box',
    price: '¥ 32.80',
    priceNumber: 32.8,
    specs: '200g · 椒盐味',
    description: '礼盒装，使用自产山茶油制作，椒盐香味，口感层次丰富',
    features: ['礼盒包装', '椒盐味', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/LH3.jpg',
    detail:
      '龙崖椒香口味，精选优质花椒与海盐调制，咸香适中，回味悠长。外皮酥脆，内馅香软，层次分明。采用自产山茶油制作，健康美味兼得。',
  },
  {
    id: 12,
    name: '山茶油心茶饼 - 秀峰云雾',
    category: '特色茶点 · 礼盒装',
    categorySlug: 'tea-cake',
    subCategory: 'gift-box',
    price: '¥ 32.80',
    priceNumber: 32.8,
    specs: '200g · 绿茶味',
    description: '礼盒装，使用自产山茶油制作，绿茶清香，回味悠长',
    features: ['礼盒包装', '绿茶味', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/LH2.jpg',
    detail:
      '秀峰云雾口味，融入庐山云雾茶精华，清新淡雅，茶香四溢。每一口都能感受到绿茶的清韵，是茶道爱好者的首选茶点。',
  },
  {
    id: 13,
    name: '山茶油心茶饼 - 三叠锦汇',
    category: '特色茶点 · 礼盒装',
    categorySlug: 'tea-cake',
    subCategory: 'gift-box',
    price: '¥ 32.80',
    priceNumber: 32.8,
    specs: '200g · 什锦装（三口味）',
    description: '礼盒装，三种口味放入一盒，一次品尝多种风味',
    features: ['礼盒包装', '三口味混合', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/LH4.jpg',
    detail:
      '三叠锦汇是精选三款经典口味的组合装，包含美庐秋桂、龙崖椒香、秀峰云雾三种风味。一次购买，尽享多重美味，是馈赠亲友的绝佳选择。',
  },
  // ---- 特色茶点 · 休闲盒装 ----
  {
    id: 14,
    name: '山茶油心茶饼 - 美庐秋桂',
    category: '特色茶点 · 休闲盒装',
    categorySlug: 'tea-cake',
    subCategory: 'normal-box',
    price: '¥ 21.90',
    priceNumber: 21.9,
    specs: '118g · 桂花味',
    description: '休闲盒装，经济实惠，桂花香味，日常茶点首选',
    features: ['休闲盒装', '桂花味', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/X2.png',
    detail:
      '经济实惠的休闲盒装，118g小包装适合个人或小家庭享用。同样的桂花香甜，同样的传统工艺，是日常茶点的实惠之选。',
  },
  {
    id: 15,
    name: '山茶油心茶饼 - 龙崖椒香',
    category: '特色茶点 · 休闲盒装',
    categorySlug: 'tea-cake',
    subCategory: 'normal-box',
    price: '¥ 21.90',
    priceNumber: 21.9,
    specs: '118g · 椒盐味',
    description: '休闲盒装，经济实惠，椒盐香味，口感层次丰富',
    features: ['休闲盒装', '椒盐味', '一级冷榨山茶油制作', '净素健康'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/X1.png',
    detail:
      '118g休闲盒装，椒盐风味浓郁。适合喜欢咸香口感的消费者，是下午茶时光的美味伴侣。',
  },
  // ---- 特色茶点 · 袋装 ----
  {
    id: 16,
    name: '山茶油心茶饼 - 桂花味',
    category: '特色茶点 · 袋装',
    categorySlug: 'tea-cake',
    subCategory: 'bag',
    price: '¥ 22.80',
    priceNumber: 22.8,
    specs: '228g · 桂花味',
    description: '袋装，大容量实惠装，桂花香味，适合家庭分享',
    features: ['袋装', '净素', '桂花味', '一级冷榨山茶油制作'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/D2.jpg',
    detail: '228g大容量袋装，桂花香气扑鼻。适合家庭分享或办公室茶歇，经济实惠的选择。',
  },
  {
    id: 17,
    name: '山茶油心茶饼 - 绿茶味',
    category: '特色茶点 · 袋装',
    categorySlug: 'tea-cake',
    subCategory: 'bag',
    price: '¥ 22.80',
    priceNumber: 22.8,
    specs: '228g · 绿茶味',
    description: '袋装，大容量实惠装，绿茶清香，适合家庭分享',
    features: ['袋装', '净素', '绿茶味', '一级冷榨山茶油制作'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/D1.jpg',
    detail: '228g袋装绿茶味茶饼，清新淡雅，茶香悠长。大容量包装，全家共享更实惠。',
  },
  {
    id: 18,
    name: '九江心茶饼 - 椒盐味',
    category: '特色茶点 · 袋装',
    categorySlug: 'tea-cake',
    subCategory: 'bag',
    price: '¥ 22.80',
    priceNumber: 22.8,
    specs: '228g · 椒盐味',
    description: '袋装，大容量实惠装，椒盐香味，适合家庭分享',
    features: ['袋装', '净素', '椒盐味', '一级冷榨山茶油制作'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Teacake/D3.jpg',
    detail: '228g袋装椒盐味茶饼，咸香可口，层次丰富。大容量实惠装，满足全家人的味蕾。',
  },
  // ---- 东北粮品 · 大米 ----
  {
    id: 20,
    name: '东北生态大米',
    category: '东北粮品',
    categorySlug: 'grain',
    subCategory: 'rice',
    price: '¥ 88.00',
    priceNumber: 88,
    specs: '5kg · 礼盒装',
    description: '来自东北平原黑土地黄金水稻带，米粒饱满，口感绵软香甜，精美礼盒装',
    features: ['黑土地', '礼盒包装', '颗粒饱满', '香甜可口'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Rice/R03.png',
    detail:
      '源自东北平原黑土地黄金水稻带，得天独厚的地理环境造就了出色的米质。米粒晶莹剔透，煮后饭香扑鼻，口感绵软有嚼劲，回甘悠长。精美礼盒包装，送礼体面。',
  },
  {
    id: 21,
    name: '东北生态大米',
    category: '东北粮品',
    categorySlug: 'grain',
    subCategory: 'rice',
    price: '¥ 68.00',
    priceNumber: 68,
    specs: '5kg · 真空装',
    description: '来自东北平原黑土地黄金水稻带，真空保鲜，新鲜度更高',
    features: ['黑土地', '真空保鲜', '颗粒饱满', '香甜可口'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Rice/R02.png',
    detail:
      '真空锁鲜包装，最大程度保持大米的新鲜度和营养成分。开袋即可闻到新米的清香，煮出的米饭粒粒分明，软糯香甜。',
  },
  {
    id: 22,
    name: '东北生态大米',
    category: '东北粮品',
    categorySlug: 'grain',
    subCategory: 'rice',
    price: '¥ 98.00',
    priceNumber: 98,
    specs: '10kg · 袋装',
    description: '大容量家庭装，经济实惠，适合大家庭长期食用',
    features: ['黑土地', '大容量装', '颗粒饱满', '超高性价比'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Rice/R04.png',
    detail:
      '10kg大容量装，超高性价比。适合人口较多的家庭或食堂使用，经济实惠的同时保证品质不打折。',
  },
  // ---- 东北粮品 · 小米 ----
  {
    id: 23,
    name: '古龙小米',
    category: '东北粮品',
    categorySlug: 'grain',
    subCategory: 'millet',
    price: '¥ 25.80',
    priceNumber: 25.8,
    specs: '1kg · 真空小盒装',
    description: '来自古龙特色产区，真空小盒装，口感醇香糯滑，营养丰富',
    features: ['古龙产区', '真空保鲜', '醇香糯滑', '营养丰富'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Rice/XM01.png',
    detail:
      '古龙小米产自江西古龙特色产区，独特的气候和土壤条件孕育出品质上乘的小米。米粒金黄饱满，熬粥浓稠香滑，营养丰富，是滋补养生的佳品。',
  },
  {
    id: 24,
    name: '古龙小米',
    category: '东北粮品',
    categorySlug: 'grain',
    subCategory: 'millet',
    price: '¥ 68.00',
    priceNumber: 68,
    specs: '4kg · 礼盒装',
    description: '来自古龙特色产区，精美礼盒装，适合商务馈赠或家庭珍藏',
    features: ['古龙产区', '礼盒包装', '醇香糯滑', '营养丰富'],
    image: 'https://yvyzthggbavfpdgkrrlb.supabase.co/storage/v1/object/public/Product/Rice/XM02.png',
    detail:
      '4kg精美礼盒装古龙小米，高端大气。无论是馈赠亲友还是商务送礼，都能彰显您的品味。品质上乘，营养丰富的健康好礼。',
  },
];

// 按分类分组
export function getProductsByCategory(): Record<string, Product[]> {
  return products.reduce<Record<string, Product[]>>((acc, p) => {
    if (!acc[p.categorySlug]) acc[p.categorySlug] = [];
    acc[p.categorySlug].push(p);
    return acc;
  }, {});
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export { products };