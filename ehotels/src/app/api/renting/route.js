import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function POST(request) {
  const body = await request.json();
  const {
    RentingID, Customer_IDType, Customer_IDNumber,
    RoomID, HotelID, ChainID, EmployeeIDType,
    EmployeeIDNumber, BookingID, StartDate, EndDate, PaymentStatus
  } = body;

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const insertRentingSql = `
      INSERT INTO Rentings (
        RentingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, 
        EmployeeIDType, EmployeeIDNumber, BookingID, PaymentStatus, StartDate, EndDate
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await connection.query(insertRentingSql, [
      RentingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID,
      EmployeeIDType, EmployeeIDNumber, BookingID || null, PaymentStatus, StartDate, EndDate
    ]);

    if (BookingID) {
      const deleteBookingSql = `DELETE FROM Bookings WHERE BookingID = ?`;
      await connection.query(deleteBookingSql, [BookingID]);
    }

    await connection.commit();

    return NextResponse.json({ message: "Check-in complete and booking cleared." });

  } catch (error) {
    await connection.rollback();
    console.error("Transaction Error:", error);
    return NextResponse.json({ error: "Transaction failed: " + error.message }, { status: 500 });

  } finally {
    connection.release();
  }
}