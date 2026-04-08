import { NextResponse } from 'next/server';
import pool from '@/lib/ehotelsDB';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const capacity = searchParams.get('capacity');
  const city = searchParams.get('city');
  const chain = searchParams.get('chain');
  const rating = searchParams.get('rating');
  const numRooms = searchParams.get('numRooms');
  const maxPrice = searchParams.get('price');
  const startDate = searchParams.get('startDate');
  const endDate = searchParams.get('endDate');

  try {
    let sqlFilterQuery = `
      SELECT Rooms.*, Hotels.HotelName, Hotels.City, Hotels.Rating, Hotels.NumberOfRooms, Chains.ChainName 
      FROM Rooms
      JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
      JOIN Chains ON Hotels.ChainID = Chains.ChainID
      WHERE Rooms.RoomStatus = 'Available'
    `;

    const params = [];

    if (capacity) {
      sqlFilterQuery += " AND Rooms.Capacity >= ?";
      params.push(capacity);
    }
    if (city) {
      sqlFilterQuery += " AND Hotels.City = ?";
      params.push(city);
    }
    if (chain) {
      sqlFilterQuery += " AND Chains.ChainName = ?";
      params.push(chain);
    }
    if (rating) {
      sqlFilterQuery += " AND Hotels.Rating >= ?";
      params.push(rating);
    }
    if (numRooms) {
      sqlFilterQuery += " AND Hotels.NumberOfRooms >= ?";
      params.push(numRooms);
    }
    if (maxPrice) {
      sqlFilterQuery += " AND Rooms.Price <= ?";
      params.push(maxPrice);
    }

    if (startDate && endDate) {
      sqlFilterQuery += ` AND Rooms.RoomID NOT IN (
        SELECT RoomID FROM Bookings 
        WHERE (StartDate <= ? AND EndDate >= ?)
      )`;
      params.push(endDate, startDate);
    }

    sqlFilterQuery += " ORDER BY Rooms.Price ASC";

    const [rows] = await pool.query(sqlFilterQuery, params);
    return NextResponse.json(rows);

  } catch (error) {
    console.error("Search Error:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}