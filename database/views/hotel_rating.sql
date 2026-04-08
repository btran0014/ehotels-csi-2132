DROP VIEW IF EXISTS hotel_rating;
CREATE VIEW hotel_rating AS
SELECT HotelID, Rating, City
FROM Hotels;