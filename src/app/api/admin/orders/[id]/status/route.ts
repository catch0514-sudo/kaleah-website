import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

function getSessionUserId(req: NextRequest): string | null {
  return req.cookies.get('admin_session')?.value || null;
}

const VALID_STATUS = ['pending', 'paid', 'shipped', 'completed', 'cancelled'];

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const body = await request.json();
    const status = body.status;
    if (!VALID_STATUS.includes(status)) {
      return NextResponse.json({ error: '无效的订单状态' }, { status: 400 });
    }
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', parseInt(id))
      .select()
      .single();
    if (error) {
      console.error('更新订单状态失败:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, order: data });
  } catch (error) {
    console.error('更新订单状态异常:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}