import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

function getSessionUserId(req: NextRequest): string | null {
  return req.cookies.get('admin_session')?.value || null;
}

export async function GET(request: NextRequest) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const supabase = getSupabaseClient();
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, parseInt(searchParams.get('pageSize') || '20', 10) || 20)
    );
    const status = searchParams.get('status') || '';
    const search = searchParams.get('search') || '';

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (status) {
      query = query.eq('status', status);
    }
    if (search) {
      query = query.or(
        `order_no.ilike.%${search}%,user_name.ilike.%${search}%,user_phone.ilike.%${search}%,product_name.ilike.%${search}%`
      );
    }

    const { data, error, count } = await query;
    if (error) {
      console.error('获取订单列表失败:', error);
      return NextResponse.json({ data: [], total: 0, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ data: data || [], total: count || 0 });
  } catch (error) {
    console.error('获取订单列表异常:', error);
    return NextResponse.json({ data: [], total: 0, error: '服务器错误' }, { status: 500 });
  }
}