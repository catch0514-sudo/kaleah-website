import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

function getSessionUserId(req: NextRequest): string | null {
  return req.cookies.get('admin_session')?.value || null;
}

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
    const tracking_no = (body.tracking_no || '').trim();
    if (!tracking_no) {
      return NextResponse.json({ error: '请输入物流单号' }, { status: 400 });
    }
    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('orders')
      .update({ status: 'shipped', tracking_no })
      .eq('id', parseInt(id))
      .eq('status', 'paid')
      .select()
      .single();
    if (error) {
      console.error('确认发货失败:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, order: data });
  } catch (error) {
    console.error('确认发货异常:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}