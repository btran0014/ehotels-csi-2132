import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const idType = searchParams.get('idType');
  const idNumber = searchParams.get('idNumber');

  try {
    let sql = `SELECT * FROM Bookings WHERE BookingID IS NOT NULL`;
    const params = [];

    if (idType) {
      sql += " AND Customer_IDType = ?";
      params.push(idType);
    }
    if (idNumber) {
      sql += " AND Customer_IDNumber LIKE ?";
      params.push(`%${idNumber}%`);
    }

    sql += " ORDER BY StartDate DESC";

    const [rows] = await pool.query(sql, params);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}