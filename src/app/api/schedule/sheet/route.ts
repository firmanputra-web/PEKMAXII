import { NextRequest, NextResponse } from 'next/server';
import { SCHEDULE_SHEETS, SCHEDULE_SPREADSHEET_ID } from '@/data/schedule';

const ALLOWED_GIDS = new Set(SCHEDULE_SHEETS.map((sheet) => sheet.gid));

export async function GET(request: NextRequest) {
  const gid = request.nextUrl.searchParams.get('gid') ?? SCHEDULE_SHEETS[0].gid;

  if (!ALLOWED_GIDS.has(gid)) {
    return NextResponse.json(
      { error: 'Invalid sheet gid' },
      { status: 400, headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  }

  try {
    const htmlViewUrl = `https://docs.google.com/spreadsheets/d/${SCHEDULE_SPREADSHEET_ID}/htmlview/sheet?headers=false&gid=${gid}&_t=${Date.now()}`;
    const response = await fetch(htmlViewUrl, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const rawHtml = await response.text();
    const styles = rawHtml.match(/<style[^>]*>[\s\S]*?<\/style>/gi) ?? [];
    const tableStart = rawHtml.indexOf('<table');
    const tableEnd = tableStart >= 0 ? rawHtml.indexOf('</table>', tableStart) : -1;

    if (tableStart < 0 || tableEnd < 0) {
      throw new Error('Spreadsheet table not found');
    }

    const tableHtml = rawHtml.slice(tableStart, tableEnd + '</table>'.length);
    const baseStyle = `<style>
      :host { display: block; background: #ffffff; color: #000000; }
      table.waffle { border-collapse: collapse; table-layout: fixed; background: #ffffff; font-family: Arial, sans-serif; }
      th.header-shim, th.row-header-shim { height: 0 !important; padding: 0 !important; border: 0 !important; line-height: 0 !important; font-size: 0 !important; }
      .ritz .waffle a { color: inherit; text-decoration: none; pointer-events: none; }
    </style>`;

    return NextResponse.json(
      {
        gid,
        html: `${baseStyle}${styles.join('')}${tableHtml}`,
      },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to load live spreadsheet' },
      { status: 502, headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  }
}
