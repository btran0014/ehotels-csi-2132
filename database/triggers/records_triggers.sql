DROP TRIGGER IF EXISTS booking_record_insert;
DROP TRIGGER IF EXISTS renting_record_insert;
DROP TRIGGER IF EXISTS renting_payment_update;

DELIMITER //
CREATE TRIGGER booking_record_insert
AFTER INSERT ON Bookings
FOR EACH ROW
BEGIN
    INSERT INTO Records (RecordID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, EmployeeIDType, EmployeeIDNumber, PaymentStatus, StartDate, EndDate, ArchivedDate)
    VALUES (NEW.BookingID, NEW.Customer_IDType, NEW.Customer_IDNumber, NEW.RoomID, NEW.HotelID, NEW.ChainID, NULL, NULL, NULL, NEW.StartDate, NEW.EndDate, NOW());
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER renting_record_insert
AFTER INSERT ON Rentings
FOR EACH ROW
BEGIN
    INSERT INTO Records (RecordID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, EmployeeIDType, EmployeeIDNumber, PaymentStatus, StartDate, EndDate, ArchivedDate)
    VALUES (NEW.RentingID, NEW.Customer_IDType, NEW.Customer_IDNumber, NEW.RoomID, NEW.HotelID, NEW.ChainID, NEW.EmployeeIDType, NEW.EmployeeIDNumber, NEW.PaymentStatus, NEW.StartDate, NEW.EndDate, NOW());
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER renting_payment_update
AFTER UPDATE ON Rentings
FOR EACH ROW
BEGIN
    IF NEW.PaymentStatus <> OLD.PaymentStatus THEN
        UPDATE Records
        SET PaymentStatus = NEW.PaymentStatus
        WHERE RecordID = NEW.RentingID;
    END IF;
END //
DELIMITER ;