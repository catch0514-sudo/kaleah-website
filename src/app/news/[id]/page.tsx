import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import NewsArticleBody from '@/components/news-article-body';
import { getArticleById, getRelatedArticles } from '@/lib/news-data';

interface NewsDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: NewsDetailPageProps) {
  const { id } = await params;
  const article = getArticleById(id);
  if (!article) {
    return {
      title: '文章未找到',
      description: '该文章不存在',
    };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { id } = await params;
  const article = getArticleById(id);

  if (!article) {
    notFound();
  }

  const relatedNews = getRelatedArticles(id, 2);

  return (
    <div className="flex flex-col bg-[#F5F7F5] min-h-screen">
      {/* 返回栏 */}
      <section className="py-6 bg-white border-b border-[#E8EDE8]">
        <div className="container mx-auto px-4">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1A3A2B] hover:text-[#C9A96E] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回品牌动态
          </Link>
        </div>
      </section>

      {/* 文章主体 */}
      <article className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* 栏目标签 */}
            <div className="flex items-center justify-center gap-3 text-sm tracking-[0.2em] text-[#C9A96E] mb-6">
              <span>{article.category}</span>
              <span className="opacity-60">·</span>
              <span>{article.subcategory}</span>
            </div>

            {/* 标题 + 元信息 */}
            <header className="text-center mb-10">
              <h1 className="text-3xl md:text-4xl font-extrabold leading-snug tracking-wide text-[#1A3A2B] mb-5">
                {article.title}
              </h1>
              <div className="flex items-center justify-center gap-5 text-sm text-[#8A9A8A] tracking-wide">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {article.author}
                </span>
              </div>
            </header>

            {/* 封面 */}
            <div className="relative w-full overflow-hidden rounded-md bg-[#E8EDE8] mb-12" style={{ aspectRatio: '16 / 9' }}>
              <Image
                src={article.cover}
                alt={article.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>

            {/* 导语 */}
            <div className="border-t border-b border-[#E8EDE8] py-7 mb-12">
              <p className="text-base md:text-lg font-medium leading-[1.9] tracking-wide text-[#1A3A2B] text-justify">
                {article.excerpt}
              </p>
            </div>

            {/* 正文（结构化区块） */}
            <NewsArticleBody blocks={article.blocks} />

            {/* 结语 */}
            <div className="mt-14 pt-10 border-t border-[#E8EDE8]">
              <p className="text-[15px] md:text-base leading-[1.9] tracking-wide text-[#3D4A3D] text-justify">
                {article.conclusion}
              </p>
            </div>

            {/* 底部落款 */}
            <footer className="mt-20 pt-12 border-t border-[#E8EDE8] text-center">
              <span className="block text-base font-bold tracking-[0.3em] text-[#1A3A2B] mb-2">
                KALEAH 科栎雅
              </span>
              <span className="block text-sm tracking-[0.2em] text-[#B0BDB0]">
                扎根自然 · 永持初心
              </span>
            </footer>
          </div>
        </div>
      </article>

      {/* 相关文章 */}
      {relatedNews.length > 0 && (
        <section className="py-16 bg-white border-t border-[#E8EDE8]">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-[#1A3A2B] mb-8 flex items-center">
                <span className="w-6 h-[3px] bg-[#C9A96E] mr-3.5" aria-hidden="true" />
                相关文章
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.id}`}
                    className="group block overflow-hidden rounded-md bg-[#F5F7F5] shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={item.cover}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 384px"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-[#8A9A8A] mb-2">
                        <span>{item.date}</span>
                        <span className="opacity-60">·</span>
                        <span>{item.subcategory}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#1A3A2B] group-hover:text-[#C9A96E] transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}