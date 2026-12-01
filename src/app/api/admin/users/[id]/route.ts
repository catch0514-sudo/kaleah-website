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

    const allowedFields = ['username', 'phone', 'address', 'role', 'is_active'];
    const updates: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) {
        updates[key] = body[key];
      }
    }
    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: '没有可更新的字段' }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('user_id', id)
      .select()
      .single();
    if (error) {
      console.error('更新用户失败:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, user: data });
  } catch (error) {
    console.error('更新用户异常:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}