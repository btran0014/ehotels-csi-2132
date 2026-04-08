import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const firstName = searchParams.get('firstName');
  const lastName = searchParams.get('lastName');
  const sortBy = searchParams.get('sortBy') || 'LastName';

  try {
    let sql = `SELECT * FROM Customers WHERE RegistrationDate IS NOT NULL`;
    const params = [];

    if (firstName) { sql += " AND FirstName LIKE ?"; params.push(`%${firstName}%`); }
    if (lastName) { sql += " AND LastName LIKE ?"; params.push(`%${lastName}%`); }

    if (sortBy === 'ID') {
      sql += " ORDER BY IDType, IDNumber";
    } else {
      sql += ` ORDER BY ${sortBy}`;
    }

    const [rows] = await pool.query(sql, params);
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const body = await request.json();
  const { IDType, IDNumber, FirstName, MiddleName, LastName, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country } = body;

  try {
    const sql = `INSERT INTO Customers 
      (IDType, IDNumber, FirstName, MiddleName, LastName, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country, RegistrationDate)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE())`;

    await pool.query(sql, [IDType, IDNumber, FirstName, MiddleName, LastName, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country]);
    return NextResponse.json({ message: "Customer created" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  const body = await request.json();
  const { IDType, IDNumber, ...updates } = body;

  try {
    const sql = `UPDATE Customers SET 
      FirstName=?, MiddleName=?, LastName=?, HouseNumber=?, StreetName=?, 
      ApartmentNumber=?, PostalCode=?, City=?, Province=?, Country=?
      WHERE IDType=? AND IDNumber=?`;

    await pool.query(sql, [
      updates.FirstName, updates.MiddleName, updates.LastName, updates.HouseNumber,
      updates.StreetName, updates.ApartmentNumber, updates.PostalCode,
      updates.City, updates.Province, updates.Country, IDType, IDNumber
    ]);
    return NextResponse.json({ message: "Customer updated" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const { searchParams } = new URL(request.url);
  const idType = searchParams.get('idType');
  const idNumber = searchParams.get('idNumber');

  try {
    await pool.query("DELETE FROM Customers WHERE IDType=? AND IDNumber=?", [idType, idNumber]);
    return NextResponse.json({ message: "Customer deleted" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}