import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET() {
  const [rows] = await pool.query(`SELECT * FROM Employees ORDER BY LastName, FirstName, MiddleName`);
  return NextResponse.json(rows);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const sql = `INSERT INTO Employees (${Object.keys(body).join(',')}) VALUES (${Object.keys(body).map(() => '?').join(',')})`;
    await pool.query(sql, Object.values(body));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { IDType, IDNumber, EmployeeRole, HotelID, ChainID, ...updates } = await req.json();

    // Map the fields that aren't part of the primary key to the SET clause
    const setClause = Object.keys(updates).map(k => `${k} = ?`).join(', ');
    const values = Object.values(updates);

    const sql = `
      UPDATE Employees 
      SET ${setClause} 
      WHERE IDType = ? AND IDNumber = ? AND EmployeeRole = ? AND HotelID = ? AND ChainID = ?
    `;

    await pool.query(sql, [...values, IDType, IDNumber, EmployeeRole, HotelID, ChainID]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const sql = `DELETE FROM Employees WHERE IDType=? AND IDNumber=? AND EmployeeRole=? AND HotelID=? AND ChainID=?`;
    await pool.query(sql, [
      searchParams.get('type'), searchParams.get('num'),
      searchParams.get('role'), searchParams.get('hId'), searchParams.get('cId')
    ]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}