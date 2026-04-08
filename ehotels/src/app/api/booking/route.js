import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function POST(request) {
  const body = await request.json();
  const { roomId, firstName, middleName, lastName, idType, idNumber, startDate, endDate } = body;

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `INSERT IGNORE INTO Customers (IDType, IDNumber, FirstName, MiddleName, LastName) 
       VALUES (?, ?, ?, ?, ?)`,
      [idType, idNumber, firstName, middleName || null, lastName]
    );

    await connection.query(
      `INSERT INTO Bookings (BookingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, StartDate, EndDate) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [("BKG_" + String(startDate) + "_" + roomId), idType, idNumber, roomId, String(roomId.split("_")[1]), String(roomId.split("_")[2]), startDate, endDate]
    );

    await connection.commit();
    return NextResponse.json({ message: "Booking created successfully" });

  } catch (error) {
    await connection.rollback();
    console.error("Booking Transaction Error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  } finally {
    connection.release();
  }
}