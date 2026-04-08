DROP VIEW IF EXISTS capacity_total;
CREATE VIEW capacity_total AS
SELECT
Rooms.HotelID,
HotelName,
Hotels.City,
Hotels.Province,
ChainName,
SUM(Capacity) AS HotelCapacity
FROM Rooms
JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
JOIN Chains ON Hotels.ChainID = Chains.ChainID
GROUP BY HotelID, HotelName, Hotels.City, Hotels.Province, ChainName;