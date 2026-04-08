/*
primary and foreign keys dont need to be indexed
assumption: MySQL automatically creates an index for each primary key and table referencing the foreign key.
*/

CREATE INDEX hotel_name_index ON Hotels(HotelName);

CREATE INDEX hotel_rating_index ON Hotels(Rating);

CREATE INDEX room_status_index ON Rooms(RoomStatus);

-- used to view customer registry within the DB
CREATE INDEX customer_search_by_name_index ON Customers(LastName, FirstName, MiddleName, RegistrationDate, IDType, IDNumber);

-- used when getting hotels based on locations
CREATE INDEX hotel_rating_sort_index ON Hotels(HotelID, HotelName, City, Province);

-- used in room search by filters
CREATE INDEX room_search_index ON Rooms(RoomID, HotelID, ChainID, RoomStatus, Price);