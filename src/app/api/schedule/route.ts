import { NextResponse } from 'next/server';
import {
  SCHEDULE_DATA,
  SCHEDULE_SHEETS,
  SCHEDULE_SPREADSHEET_ID,
  parseScheduleSheetHtml,
} from '@/data/schedule';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const timestamp = Date.now();
    const perSheetItems = await Promise.all(
      SCHEDULE_SHEETS.map(async (sheet, idx) => {
        const htmlViewUrl = `https://docs.google.com/spreadsheets/d/${SCHEDULE_SPREADSHEET_ID}/htmlview/sheet?headers=false&gid=${sheet.gid}&_t=${timestamp}`;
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
        const htmlText = await response.text();
        return parseScheduleSheetHtml(htmlText, sheet.date, idx);
      })
    );

    return NextResponse.json(
      { items: perSheetItems.flat(), source: 'sheets' },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch {
    return NextResponse.json(
      { items: SCHEDULE_DATA, source: 'fallback' },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  }
}
