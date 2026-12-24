import { NextResponse } from 'next/server';
import {
  SCHEDULE_DATA,
  SCHEDULE_SHEETS,
  SCHEDULE_SPREADSHEET_ID,
  parseScheduleSheetCsv,
} from '@/data/schedule';

export async function GET() {
  try {
    const perSheetItems = await Promise.all(
      SCHEDULE_SHEETS.map(async (sheet, idx) => {
        const csvUrl = `https://docs.google.com/spreadsheets/d/${SCHEDULE_SPREADSHEET_ID}/export?format=csv&gid=${sheet.gid}`;
        const response = await fetch(csvUrl, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const csvText = await response.text();
        return parseScheduleSheetCsv(csvText, sheet.date, idx);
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
