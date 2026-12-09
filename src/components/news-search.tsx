"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import Image from "next/image";

export interface NewsCardItem {
    id: string;
    title: string;
    category: string;
    subcategory?: string;
    date: string;
    excerpt: string;
    cover: string;
    tagColor: string;
}

interface NewsSearchProps {
    initialNews: NewsCardItem[];
}

/** 高亮关键词（转义正则特殊字符） */
function highlightText(text: string, keyword: string): React.ReactNode {
    if (!keyword.trim()) return text;

    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) =>
        regex.test(part) ? (
            <mark key={i} className="bg-yellow-200/80 text-green-900 px-0.5 rounded">
                {part}
            </mark>
        ) : (
            <span key={i}>{part}</span>
        )
    );
}

export default function NewsSearch({ initialNews }: NewsSearchProps) {
    const [query, setQuery] = useState("");

    // 本地过滤标题、摘要与栏目标签
    const filteredNews = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return initialNews;
        return initialNews.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                item.excerpt.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                (item.subcategory || "").toLowerCase().includes(q)
        );
    }, [query, initialNews]);

    return (
        <div className="space-y-6">
            {/* 搜索栏 */}
            <form
                onSubmit={(e) => e.preventDefault()}
                className="relative max-w-xl mx-auto"
            >
                <div className="relative flex items-center">
                    <Search className="absolute left-4 h-5 w-5 text-emerald-400 pointer-events-none" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="搜索新闻标题、摘要或栏目..."
                        className="w-full pl-12 pr-12 py-3.5 rounded-full border-2 border-emerald-200 bg-white/80 backdrop-blur-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            className="absolute right-3 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            title="清空搜索"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </form>

            {/* 搜索结果状态 */}
            {query.trim() && (
                <div className="text-center text-sm text-gray-500">
                    {filteredNews.length > 0 ? (
                        <span>
                            找到 <strong className="text-emerald-600">{filteredNews.length}</strong> 条与
                            &ldquo;<strong className="text-emerald-700">{query.trim()}</strong>&rdquo;
                            相关的新闻
                        </span>
                    ) : (
                        <span className="text-gray-400">未找到与 &ldquo;{query.trim()}&rdquo; 相关的新闻</span>
                    )}
                </div>
            )}

            {/* 新闻列表 */}
            {filteredNews.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredNews.map((item) => (
                        <Link
                            key={item.id}
                            href={`/news/${item.id}`}
                            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={item.cover}
                                    alt={item.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="absolute top-3 left-3">
                                    <span
                                        className={`px-3 py-1 text-xs font-medium text-white rounded-full ${item.tagColor}`}
                                    >
                                        {item.subcategory || item.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex items-center text-xs text-gray-500 mb-3">
                                    <span>{item.date}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                                    {highlightText(item.title, query)}
                                </h3>
                                <p className="text-sm text-gray-600 line-clamp-2">
                                    {highlightText(item.excerpt, query)}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <div className="text-6xl mb-4">📰</div>
                    <p className="text-gray-500 text-lg">
                        {query.trim() ? "未找到相关新闻" : "暂无新闻"}
                    </p>
                </div>
            )}
        </div>
    );
}