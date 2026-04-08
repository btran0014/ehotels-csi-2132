import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
  const [rows] = await pool.query(`
    SELECT Rooms.*, Hotels.HotelName 
    FROM Rooms 
    JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID 
    ORDER BY Hotels.HotelName ASC
  `);
  return NextResponse.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const sql = `INSERT INTO Rooms (${Object.keys(body).join(',')}) VALUES (${Object.keys(body).map(() => '?').join(',')})`;
  await pool.query(sql, Object.values(body));
  return NextResponse.json({ success: true });
}

export async function PUT(req) {
  const { RoomID, HotelID, ChainID, ...updates } = await req.json();
  const sql = `UPDATE Rooms SET ${Object.keys(updates).map(k => `${k}=?`).join(',')} WHERE RoomID=? AND HotelID=? AND ChainID=?`;
  await pool.query(sql, [...Object.values(updates), RoomID, HotelID, ChainID]);
  return NextResponse.json({ success: true });
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  await pool.query("DELETE FROM Rooms WHERE RoomID=? AND HotelID=? AND ChainID=?",
    [searchParams.get('id'), searchParams.get('hId'), searchParams.get('cId')]);
  return NextResponse.json({ success: true });
}