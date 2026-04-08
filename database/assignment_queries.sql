-- TOP 10 HOTELS IN THE COUNTRY
SELECT HotelName, City, Rating
FROM Hotels
ORDER BY Rating DESC
LIMIT 10;

-- TOP 3 HOTELS PER CITY
SELECT HotelName, City, Rating
FROM(
    SELECT
    HotelName,
    City,
    Rating,
    ROW_NUMBER() OVER(PARTITION BY City ORDER BY Rating DESC) AS hotel_rank
    FROM Hotels
) AS ranked_hotels
WHERE hotel_rank <=3;

-- HOTEL ROOMS THAT ARE BELOW AVERAGE PRICE PER CITY
SELECT RoomID, HotelName, City, Price
FROM Rooms
JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
WHERE Price < (SELECT AVG(Price) FROM Rooms)
ORDER BY City ASC, Price ASC;

-- AVERAGE CHAIN RATING
SELECT Chains.ChainID, ROUND(AVG(Rating),1)
FROM Chains
JOIN Hotels ON Chains.ChainID = Hotels.ChainID
GROUP BY ChainID
ORDER BY ChainID ASC;


-- SORT CUSTOMERS BY LAST NAME, FIRST NAME, MIDDLE NAME USING INDEX
SELECT Customers.LastName, Customers.FirstName, Customers.MiddleName, Customers.RegistrationDate, Customers.IDType, Customers.IDNumber
FROM Customers
ORDER BY LastName ASC, FirstName ASC, MiddleName ASC;

-- CUSTOMER SEARCH FOR ROOMS BY FILTERS
SELECT Rooms.*, Hotels.HotelName, Hotels.City, Hotels.Rating, Hotels.NumberOfRooms, Chains.ChainName 
FROM Rooms
JOIN Hotels ON Rooms.HotelID = Hotels.HotelID AND Rooms.ChainID = Hotels.ChainID
JOIN Chains ON Hotels.ChainID = Chains.ChainID
WHERE Capacity = ? AND Hotels.City = ? AND Chains.ChainName = ? AND Hotels.Rating = ? AND Hotels.NumberOfRooms = ? AND Price = ? AND RoomStatus = 'Available'
ORDER BY HotelID DESC;

-- CUSTOMER BOOKS A ROOM
INSERT INTO Bookings (BookingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, StartDate, EndDate) VALUES (?, ?, ?, ?, ?, ?, ?, ?);

-- EMPLOYEE HANDLES RENTING
INSERT INTO Rentings (RentingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, EmployeeIDType, EmployeeIDNumber, BookingID, PaymentStatus, StartDate, EndDate )
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);

-- PAYMENT GOES THROUGH
UPDATE Rentings
SET PaymentStatus = "PAID"
WHERE RentingID = ?;


/*
-- SORT CUSTOMERS BY ID TYPE SSN
SELECT Customers.IDType, Customers.IDNumber, Customers.LastName, Customers.FirstName, Customers.MiddleName
FROM Customers
WHERE IDType = 'SSN'
ORDER BY IDNumber;

-- SORT CUSTOMERS BY ID TYPE SIN
SELECT Customers.IDType, Customers.IDNumber, Customers.LastName, Customers.FirstName, Customers.MiddleName
FROM Customers
WHERE IDType = 'SIN'
ORDER BY IDNumber;
*/