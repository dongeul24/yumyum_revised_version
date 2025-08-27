import { SearchType } from '@/shared/types/Search';
import { NextResponse } from 'next/server';

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);

  const page = searchParams.get('page');
  const keyword = searchParams.get('keyword');

  try {
    const res = await fetch(
      `https://apis.data.go.kr/1471000/FoodNtrCpntDbInfo02/getFoodNtrCpntDbInq02?serviceKey=${process.env.API_KEY}&pageNo=${page}&numOfRows=10&type=json&FOOD_NM_KR=${keyword}`,
    );

    if (!res.ok) {
      return NextResponse.json({ error: 'HTTP error occurred' }, { status: res.status || 500 });
    }

    const data = await res.json();
    const searchData: SearchType = data.body;

    return NextResponse.json({
      data: searchData.items,
      nextPage: searchData.pageNo * searchData.numOfRows < searchData.totalCount ? searchData.pageNo + 1 : null,
    });
  } catch (error) {
    console.error('error => ', error);
    return NextResponse.json({ error: 'Internal server error occurred' }, { status: 500 });
  }
}
