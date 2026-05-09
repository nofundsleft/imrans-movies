import { getSeasonDetails } from '@/lib/tmdb';
import { NextResponse } from 'next/server';

export async function GET(
  _req: Request,
  { params }: { params: { id: string; season: string } }
) {
  try {
    const data = await getSeasonDetails(params.id, Number(params.season));
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: 'Failed to fetch season data' }, { status: 500 });
  }
}
