import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
    try {
        const [rows] = await pool.query('SELECT * FROM rooms_available');
        return NextResponse.json(rows);
    } catch (error) {
        console.error("Database Error:", error);
        return NextResponse.json({ error: 'Failed to fetch rooms' }, { status: 500 });
    }
}