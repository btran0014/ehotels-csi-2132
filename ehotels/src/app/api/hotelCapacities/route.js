import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
    try {
        const [rows] = await pool.query('SELECT * FROM capacity_total');
        return NextResponse.json(rows);
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: 'Failed to fetch the aggregated hotel capacities' }, { status: 500 });
    }
}