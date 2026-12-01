import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 已登录访问登录页 → 重定向到后台新闻管理
  // 登录态通过自定义 admin_session cookie 判断（由 /api/admin/auth 设置）
  const hasSession = req.cookies.has('admin_session');

  if (pathname === '/admin/login' && hasSession) {
    return NextResponse.redirect(new URL('/admin/news', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/login'],
};