import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const chain = searchParams.get('chain');
  const hotelName = searchParams.get('hotelName');

  try {
    let sql = `
      SELECT Rooms.*, Hotels.HotelName, Chains.ChainName, Hotels.City
      FROM Rooms
      JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
      JOIN Chains ON Hotels.ChainID = Chains.ChainID
      WHERE Rooms.RoomStatus = 'Available'
    `;
    const params = [];

    if (chain) {
      sql += " AND Chains.ChainName LIKE ?";
      params.push(`%${chain}%`);
    }
    if (hotelName) {
      sql += " AND Hotels.HotelName LIKE ?";
      params.push(`%${hotelName}%`);
    }

    const [rows] = await pool.query(sql, params);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch available rooms" }, { status: 500 });
  }
}