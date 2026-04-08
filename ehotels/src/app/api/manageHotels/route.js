import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
  const [rows] = await pool.query(`
    SELECT Hotels.*, Chains.ChainName 
    FROM Hotels 
    JOIN Chains ON Hotels.ChainID = Chains.ChainID 
    ORDER BY Chains.ChainName ASC
  `);
  return NextResponse.json(rows);
}

export async function POST(req) {
  const body = await req.json();
  const keys = Object.keys(body);
  const values = Object.values(body);
  const sql = `INSERT INTO Hotels (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`;
  await pool.query(sql, values);
  return NextResponse.json({ message: "Hotel Added" });
}

export async function PUT(req) {
  const { HotelID, ChainID, ...updates } = await req.json();
  const sql = `UPDATE Hotels SET ${Object.keys(updates).map(k => `${k}=?`).join(',')} WHERE HotelID=? AND ChainID=?`;
  await pool.query(sql, [...Object.values(updates), HotelID, ChainID]);
  return NextResponse.json({ message: "Hotel Updated" });
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url);
  await pool.query("DELETE FROM Hotels WHERE HotelID=? AND ChainID=?", [searchParams.get('hotelId'), searchParams.get('chainId')]);
  return NextResponse.json({ message: "Hotel Deleted" });
}