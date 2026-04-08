DROP VIEW IF EXISTS area_availability_count;
CREATE VIEW area_availability_count AS 
SELECT
City,
Province,
COUNT(RoomStatus) AS RoomCount
FROM Rooms
JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
WHERE RoomStatus = 'Available'
GROUP BY City, Province
ORDER BY Province ASC;