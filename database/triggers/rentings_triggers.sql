DROP TRIGGER IF EXISTS after_room_rented;
DROP TRIGGER IF EXISTS check_rental_date;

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