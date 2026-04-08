import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
    try {
        const [rows] = await pool.query('SELECT * FROM area_availability_count');
        return NextResponse.json(rows);
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: 'Failed to fetch rooms availability counts for each area' }, { status: 500 });
    }
}