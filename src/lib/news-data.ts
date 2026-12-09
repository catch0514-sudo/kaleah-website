/**
 * 品牌动态（新闻）静态数据
 *
 * 内容移植自微信小程序 subpackage/pages/news/ 下的三篇品牌文章：
 * - harvest（基地纪事）：三清山自有基地完成秋季油茶果采收
 * - purity（品控标准）：从原料到成品：净素食品的 0 添加标准
 * - ambassador（推荐官计划）：分享净素好物，成为品牌推荐官
 *
 * 采用结构化 block 描述，供 /news 列表页与 /news/[id] 详情页共用渲染。
 */

export type NewsBlock =
    | { type: 'section'; title: string; paragraphs: string[] }
    | { type: 'paragraph'; text: string }
    | { type: 'image'; src: string; caption?: string }
    | { type: 'quote'; text: string; author?: string }
    | { type: 'stats'; items: { value: string; unit?: string; label: string }[] }
    | { type: 'steps'; items: { num: string; title: string; desc: string }[] }
    | { type: 'cta'; text: string; hint?: string; href: string };

export interface NewsArticle {
    /** 路由 slug，对应 /news/[id] */
    id: string;
    /** 主栏目，如「品牌动态」 */
    category: string;
    /** 子栏目，如「基地纪事」 */
    subcategory: string;
    title: string;
    date: string;
    author: string;
    excerpt: string;
    /** 封面图（public 下路径） */
    cover: string;
    /** 列表卡片角标底色（Tailwind class） */
    tagColor: string;
    blocks: NewsBlock[];
    /** 结语 */
    conclusion: string;
}

const WEIDIAN_DISTRIBUTION_URL =
    'https://h5.weidian.com/m/fxseller/recruitment.html#/home/1629509615';

export const NEWS_ARTICLES: NewsArticle[] = [
    {
        id: 'harvest',
        category: '品牌动态',
        subcategory: '基地纪事',
        title: '三清山自有基地完成秋季油茶果采收',
        date: '2026-10-18',
        author: 'KALEAH 品牌中心',
        excerpt:
            '深秋十月，霜降将至。江西上饶三清山山脉深处，科栎雅自有油茶基地迎来今年秋季采收季。海拔 800 米以上的野生油茶林间，农户们背着竹篓，开始了一年中最重要的一次采摘。',
        cover: '/news/harvest-01.jpg',
        tagColor: 'bg-green-500',
        blocks: [
            {
                type: 'section',
                title: '天生天养',
                paragraphs: [
                    '与许多人工种植园不同，科栎雅油茶基地坚持“天生天养”的原生态理念：不打农药、不施化肥，油茶树与山林草木共生，历经四季风霜雨露，自然孕育出饱满的油茶果。',
                ],
            },
            {
                type: 'image',
                src: '/news/harvest-01.jpg',
                caption: '清晨的油茶林，农户正在采摘自然成熟的油茶果',
            },
            {
                type: 'section',
                title: '24 小时之内',
                paragraphs: [
                    '采摘下来的油茶果，必须在 24 小时内运往山下初加工厂进行晾晒和剥壳。随后，这些油茶籽将被送往科栎雅生产基地，采用一级低温冷榨工艺，锁住山茶油中高达 79.5% 的不饱和脂肪酸与丰富的维生素 E。',
                ],
            },
            {
                type: 'quote',
                text: '我们只采摘自然成熟、自然落果的油茶籽，这是对自然最起码的敬畏。',
                author: '基地负责人',
            },
            {
                type: 'image',
                src: '/news/harvest-02.jpg',
                caption: '自然落果的油茶籽，颗粒饱满，油质清亮',
            },
            {
                type: 'section',
                title: '从一棵树到一滴油',
                paragraphs: [
                    '从一棵树到一滴油，科栎雅始终遵循“从土壤到餐桌，源头可溯”的承诺。本次采收的优质油茶果，预计将在年底完成压榨与灌装，届时将为消费者带来最新鲜、最纯粹的净素好油。',
                ],
            },
            {
                type: 'stats',
                items: [
                    { value: '800', unit: 'm', label: '基地海拔' },
                    { value: '24', unit: 'h', label: '采摘到初加工' },
                    { value: '79.5', unit: '%', label: '不饱和脂肪酸' },
                ],
            },
        ],
        conclusion:
            '霜降之后，油茶果将进入晾晒与剥壳环节。从山林到餐桌，这条路科栎雅已经走了多年，也将继续走下去。',
    },
    {
        id: 'purity',
        category: '品牌动态',
        subcategory: '品控标准',
        title: '从原料到成品：净素食品的 0 添加标准',
        date: '2026-10-02',
        author: 'KALEAH 品牌中心',
        excerpt:
            '在快节奏的现代生活中，食品添加剂似乎成了行业惯例。但在科栎雅，有一条底线始终没有松动：为所有消费者，尤其是净素人群，提供真正纯粹、安心的食物。这条底线，写在从源头到餐桌的每一个环节里。',
        cover: '/news/purity-01.jpg',
        tagColor: 'bg-amber-500',
        blocks: [
            {
                type: 'section',
                title: '源头不妥协',
                paragraphs: [
                    '“0 添加”不是一句营销口号，而是一套严苛的品控体系。从三清山的野生山茶籽，到东北松嫩平原的黑土地稻米，科栎雅在源头就拒绝农药残留与化学催熟，让植物顺应四时，自然生长。',
                ],
            },
            {
                type: 'image',
                src: '/news/purity-01.jpg',
                caption: '三清山野生山茶籽与东北黑土地稻米，源头可溯',
            },
            {
                type: 'section',
                title: '加工不添加',
                paragraphs: [
                    '在加工环节，科栎雅采用一级低温冷榨工艺提取山茶油，全程物理压榨，不使用任何化学溶剂。山茶油心茶饼则传承古法“三烘两熟”工艺，用山茶油替代工业起酥油，坚决不添加香精、色素与防腐剂。',
                ],
            },
            {
                type: 'quote',
                text: '我们坚信，自然的馈赠无需修饰。少一点化学干预，就能多一点健康本味。',
                author: '品控负责人',
            },
            {
                type: 'image',
                src: '/news/purity-02.jpg',
                caption: '低温冷榨出油，全程物理压榨，无化学溶剂',
            },
            {
                type: 'section',
                title: '出厂不放行',
                paragraphs: [
                    '每一批次的产品出厂前，都要经过严格的检验。科栎雅深知，做食品就是做良心。未来，品牌将继续深耕净素健康领域，用最严苛的标准，守护消费者和家人的每一餐。',
                ],
            },
            {
                type: 'stats',
                items: [
                    { value: '0', label: '化学添加' },
                    { value: '100', unit: '%', label: '物理压榨' },
                    { value: '每批', label: '出厂全检' },
                ],
            },
        ],
        conclusion:
            '标准写在纸上，也落在每一批产品里。0 添加不是终点，而是科栎雅对净素人群的长期承诺。',
    },
    {
        id: 'ambassador',
        category: '品牌动态',
        subcategory: '推荐官计划',
        title: '分享净素好物，成为品牌推荐官',
        date: '2026-11-11',
        author: 'KALEAH 品牌中心',
        excerpt:
            '好的事物，值得被更多人看见；健康的理念，更需要被广泛传递。科栎雅“品牌推荐官”计划正式上线，诚邀认同“扎根自然，永持初心”的你，一起把净素好物分享给身边的人。',
        cover: '/news/ambassador-cover.png',
        tagColor: 'bg-orange-500',
        blocks: [
            {
                type: 'cta',
                text: '立即成为品牌推荐官',
                hint: '进入科栎雅微店，一键申请分销',
                href: WEIDIAN_DISTRIBUTION_URL,
            },
            {
                type: 'section',
                title: '为什么是推荐官',
                paragraphs: [
                    '无论你是注重饮食健康的素食者，还是热爱分享生活好物的达人，只要你认同科栎雅的品牌理念，都可以零门槛加入推荐官行列。不需要囤货，不需要开店，你要做的只有一件事——把真正好的东西，分享给真正需要的人。',
                ],
            },
            {
                type: 'quote',
                text: '分享健康，本身就是一种福报。把自然的好味道带给身边的人，同时获得一份回馈。',
                author: '品牌推荐官招募说明',
            },
            {
                type: 'image',
                src: '/news/ambassador-01.jpg',
                caption: '一席素斋，把好物递给身边的人',
            },
            {
                type: 'section',
                title: '三步即可开启',
                paragraphs: [
                    '整个流程公开透明，无需押金，无需囤货。你只需要保存下方二维码，用微信扫码进入科栎雅微店，申请成为分销员，之后就可以在分销页面挑选商品，分享给好友。好友通过你的链接下单，你将获得相应的回馈。',
                ],
            },
            {
                type: 'steps',
                items: [
                    {
                        num: '01',
                        title: '扫码申请',
                        desc: '保存二维码，微信扫一扫进入微店，申请成为分销员',
                    },
                    {
                        num: '02',
                        title: '挑选发送',
                        desc: '在微店分销页面选择商品，一键分享链接或海报给好友',
                    },
                    {
                        num: '03',
                        title: '好友下单',
                        desc: '好友通过你的分享链接下单，你将获得相应回馈',
                    },
                ],
            },
            {
                type: 'image',
                src: '/bases/weidian-qr.jpg',
                caption: '微信扫码，进入科栎雅微店申请分销',
            },
            {
                type: 'cta',
                text: '扫码申请成为推荐官',
                hint: '保存二维码 · 微信扫码即可申请',
                href: WEIDIAN_DISTRIBUTION_URL,
            },
            {
                type: 'section',
                title: '回馈与规则',
                paragraphs: [
                    '推荐官的回馈按实际成交结算，公开透明，结算方便快捷。具体比例与规则，可在申请通过后的分销后台查看；如对规则有疑问，也可联系品牌中心咨询。',
                    '我们相信，回馈不是目的，而是让“分享”这件事可以长久。把自然的好味道传递给更多人，让分享本身成为一件值得坚持的事。',
                ],
            },
        ],
        conclusion:
            '期待与你携手，把这份来自大自然的纯净馈赠，传递给更多人。科栎雅品牌推荐官，等你加入。',
    },
];

/** 按 id 获取文章 */
export function getArticleById(id: string): NewsArticle | null {
    return NEWS_ARTICLES.find((article) => article.id === id) ?? null;
}

/** 按日期倒序获取最新文章 */
export function getLatestArticles(limit = 3): NewsArticle[] {
    return [...NEWS_ARTICLES]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, limit);
}

/** 获取除指定 id 外的相关文章 */
export function getRelatedArticles(currentId: string, limit = 2): NewsArticle[] {
    return NEWS_ARTICLES.filter((article) => article.id !== currentId).slice(0, limit);
}