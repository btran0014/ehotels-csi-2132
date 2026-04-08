DROP VIEW IF EXISTS rooms_available;
CREATE VIEW rooms_available AS 
SELECT
RoomNumber,
RoomID,
Rooms.HotelID,
RoomStatus,
City,
Province,
HotelName,
Price
FROM Rooms
JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
WHERE RoomStatus = 'Available'
ORDER BY Price ASC;