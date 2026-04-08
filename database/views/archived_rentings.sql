DROP VIEW IF EXISTS archived_rentings;
CREATE VIEW archived_rentings AS
SELECT *
FROM Records
WHERE EmployeeIDType IS NOT NULL AND EmployeeIDNumber IS NOT NULL AND PaymentStatus IS NOT NULL
ORDER BY HotelID;