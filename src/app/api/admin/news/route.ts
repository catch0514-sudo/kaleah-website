import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// 校验管理员会话
function getSessionUserId(req: NextRequest): string | null {
  const session = req.cookies.get('admin_session')?.value;
  return session || null;
}

export async function GET(request: NextRequest) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const supabase = getSupabaseClient();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';

    let query = supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });

    if (search) {
      query = query.or(`title.ilike.%${search}%,excerpt.ilike.%${search}%`);
    }
    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query;
    if (error) {
      console.error('获取新闻列表失败:', error);
      return NextResponse.json({ news: [], error: error.message }, { status: 500 });
    }
    return NextResponse.json({ news: data || [] });
  } catch (error) {
    console.error('获取新闻列表异常:', error);
    return NextResponse.json({ news: [], error: '服务器错误' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const supabase = getSupabaseClient();

    const payload = {
      title: body.title,
      category: body.category,
      date: body.date || new Date().toISOString(),
      author: body.author || '科栎雅品牌部',
      excerpt: body.excerpt,
      image: body.image,
      content: body.content || '',
      tag_color: body.tag_color || 'bg-green-600',
      is_published: body.is_published ?? true,
    };

    const { data, error } = await supabase.from('news').insert(payload).select().single();
    if (error) {
      console.error('创建新闻失败:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, news: data });
  } catch (error) {
    console.error('创建新闻异常:', error);
    return NextResponse.json({ success: false, error: '服务器错误' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ success: false, error: '缺少新闻 ID' }, { status: 400 });
    }
    const supabase = getSupabaseClient();

    // 仅更新提供的字段，避免整行覆盖导致必填字段缺失
    const allowedFields = [
      'title',
      'category',
      'date',
      'author',
      'excerpt',
      'image',
      'content',
      'tag_color',
      'is_published',
    ];
    const updates: Record<string, unknown> = {};
    for (const key of allowedFields) {
      if (body[key] !== undefined) {
        updates[key] = body[key];
      }
    }

    const { data, error } = await supabase
      .from('news')
      .update(updates)
      .eq('id', body.id)
      .select()
      .single();
    if (error) {
      console.error('更新新闻失败:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true, news: data });
  } catch (error) {
    console.error('更新新闻异常:', error);
    return NextResponse.json({ success: false, error: '服务器错误' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!getSessionUserId(request)) {
    return NextResponse.json({ error: '未登录' }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: '缺少新闻 ID' }, { status: 400 });
    }
    const supabase = getSupabaseClient();
    const { error } = await supabase.from('news').delete().eq('id', parseInt(id));
    if (error) {
      console.error('删除新闻失败:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('删除新闻异常:', error);
    return NextResponse.json({ success: false, error: '服务器错误' }, { status: 500 });
  }
}