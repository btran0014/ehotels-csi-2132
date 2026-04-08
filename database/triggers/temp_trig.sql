DROP TRIGGER IF EXISTS after_hotel_insert;
DROP TRIGGER IF EXISTS after_hotel_delete;
DROP TRIGGER IF EXISTS after_room_insert;
DROP TRIGGER IF EXISTS after_room_delete;
DROP TRIGGER IF EXISTS after_room_rented;
DROP TRIGGER IF EXISTS check_rental_date;
DROP TRIGGER IF EXISTS check_booking_date;
DROP TRIGGER IF EXISTS booking_record_insert;
DROP TRIGGER IF EXISTS renting_record_insert;
DROP TRIGGER IF EXISTS renting_payment_update;



DELIMITER //
CREATE TRIGGER after_hotel_insert
AFTER INSERT ON Hotels
FOR EACH ROW
BEGIN
    UPDATE Chains
    SET NumberOfHotels = NumberOfHotels + 1
    WHERE ChainID = NEW.ChainID;
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER after_hotel_delete
AFTER DELETE ON Hotels
FOR EACH ROW
BEGIN 
    UPDATE Chains
        SET NumberOfHotels = NumberOfHotels - 1
        WHERE ChainID = OLD.ChainID AND NumberOfHotels > 0;
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER after_room_insert
AFTER INSERT ON Rooms
FOR EACH ROW
BEGIN
    UPDATE Hotels
    SET NumberOfRooms = NumberOfRooms + 1
    WHERE ChainID = NEW.ChainID AND HotelID = NEW.HotelID;
END //
DELIMITER ;

DELIMITER //
CREATE TRIGGER after_room_delete
AFTER DELETE ON Rooms
FOR EACH ROW
BEGIN 
    UPDATE Hotels
        SET NumberOfRooms = NumberOfRooms - 1
        WHERE ChainID = OLD.ChainID AND HotelID = OLD.HotelID AND NumberOfRooms > 0;
END //
DELIMITER ;

DELIMITER //

CREATE TRIGGER after_room_rented
AFTER INSERT ON Rentings
FOR EACH ROW
BEGIN
    UPDATE Rooms
    SET RoomStatus = 'Unavailable'
    WHERE RoomID = NEW.RoomID AND HotelID = NEW.HotelID AND ChainID = NEW.ChainID;
END //
DELIMITER ;

DELIMITER //

CREATE TRIGGER check_rental_date
BEFORE INSERT ON Rentings
FOR EACH ROW
BEGIN
    IF NEW.EndDate <= NEW.StartDate THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Checkout date cannot be before start date.';
END IF;
END//
DELIMITER ;

DELIMITER //
CREATE TRIGGER check_booking_date
BEFORE INSERT ON Bookings
FOR EACH ROW
BEGIN
    IF NEW.EndDate <= NEW.StartDate THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Checkout date cannot be before start date.';
END IF;
END//
DELIMITER ;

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