import Image from 'next/image';
import { NewsBlock } from '@/lib/news-data';

/**
 * 品牌文章正文渲染器
 *
 * 将结构化 NewsBlock 渲染为与小程序一致的新中式排版：
 * 墨绿正文（#1A3A2B / #3D4A3D）+ 金色点缀（#C9A96E），
 * 金线小节标题、白底引文卡片、数据条、编号步骤、CTA 按钮。
 */

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h2 className="flex items-center text-xl md:text-2xl font-bold text-[#1A3A2B] tracking-wide mb-5">
            <span className="w-6 h-[3px] bg-[#C9A96E] mr-3.5 shrink-0" aria-hidden="true" />
            {children}
        </h2>
    );
}

function BlockRenderer({ block }: { block: NewsBlock }) {
    switch (block.type) {
        case 'section':
            return (
                <section className="mb-12">
                    <SectionTitle>{block.title}</SectionTitle>
                    {block.paragraphs.map((text, i) => (
                        <p
                            key={i}
                            className="text-[15px] md:text-base leading-[1.9] tracking-wide text-[#3D4A3D] text-justify mb-4 last:mb-0"
                        >
                            {text}
                        </p>
                    ))}
                </section>
            );

        case 'paragraph':
            return (
                <p className="text-[15px] md:text-base leading-[1.9] tracking-wide text-[#3D4A3D] text-justify mb-6">
                    {block.text}
                </p>
            );

        case 'image':
            return (
                <figure className="my-12">
                    <div className="relative w-full overflow-hidden rounded-md bg-[#E8EDE8]" style={{ aspectRatio: '3 / 2' }}>
                        <Image
                            src={block.src}
                            alt={block.caption || '文章配图'}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 768px"
                        />
                    </div>
                    {block.caption && (
                        <figcaption className="mt-3 text-center text-sm text-[#8A9A8A] tracking-wide">
                            {block.caption}
                        </figcaption>
                    )}
                </figure>
            );

        case 'quote':
            return (
                <blockquote className="relative my-14 rounded-md bg-white p-8 pl-12 shadow-sm">
                    <span
                        className="absolute top-1 left-5 font-serif text-6xl leading-none text-[#C9A96E]/25 select-none"
                        aria-hidden="true"
                    >
                        &ldquo;
                    </span>
                    <p className="text-[15px] md:text-base font-medium leading-[1.8] tracking-wide text-[#1A3A2B]">
                        {block.text}
                    </p>
                    {block.author && (
                        <footer className="mt-4 text-right text-sm text-[#8A9A8A]">
                            —— {block.author}
                        </footer>
                    )}
                </blockquote>
            );

        case 'stats':
            return (
                <div className="my-12 flex rounded-md bg-white py-8 shadow-sm">
                    {block.items.map((item, i) => (
                        <div
                            key={i}
                            className="relative flex flex-1 flex-col items-center px-2"
                        >
                            {i > 0 && (
                                <span
                                    className="absolute left-0 top-1/2 h-10 w-px -translate-y-1/2 bg-[#E8EDE8]"
                                    aria-hidden="true"
                                />
                            )}
                            <div className="flex items-baseline">
                                <span className="text-3xl md:text-4xl font-extrabold tracking-wide text-[#1A3A2B]">
                                    {item.value}
                                </span>
                                {item.unit && (
                                    <span className="ml-1 text-sm font-semibold text-[#C9A96E]">
                                        {item.unit}
                                    </span>
                                )}
                            </div>
                            <span className="mt-2 text-xs md:text-sm tracking-wide text-[#8A9A8A]">
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
            );

        case 'steps':
            return (
                <div className="my-12 space-y-0">
                    {block.items.map((step, i) => (
                        <div key={step.num}>
                            <div className="flex items-start gap-5 py-5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1A3A2B] text-base font-bold text-[#C9A96E]">
                                    {step.num}
                                </span>
                                <div className="flex flex-col gap-1 pt-1">
                                    <span className="text-base md:text-lg font-bold text-[#1A3A2B]">
                                        {step.title}
                                    </span>
                                    <span className="text-sm leading-relaxed text-[#3D4A3D]">
                                        {step.desc}
                                    </span>
                                </div>
                            </div>
                            {i < block.items.length - 1 && (
                                <div className="ml-6 h-6 w-px bg-[#D5DED5]" aria-hidden="true" />
                            )}
                        </div>
                    ))}
                </div>
            );

        case 'cta':
            return (
                <div className="my-12 flex flex-col items-center gap-2.5">
                    <a
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-[#1A3A2B] px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#245039] hover:shadow-lg"
                    >
                        {block.text}
                        <span
                            className="transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                        >
                            ›
                        </span>
                    </a>
                    {block.hint && (
                        <span className="text-sm text-[#8A9A8A]">{block.hint}</span>
                    )}
                </div>
            );

        default:
            return null;
    }
}

export default function NewsArticleBody({ blocks }: { blocks: NewsBlock[] }) {
    return (
        <div className="px-6 md:px-0">
            {blocks.map((block, i) => (
                <BlockRenderer key={i} block={block} />
            ))}
        </div>
    );
}