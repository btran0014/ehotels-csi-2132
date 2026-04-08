DROP VIEW IF EXISTS archived_bookings;
CREATE VIEW archived_bookings AS
SELECT *
FROM Records
WHERE EmployeeIDType IS NULL AND EmployeeIDNumber IS NULL AND PaymentStatus IS NULL
ORDER BY HotelID;