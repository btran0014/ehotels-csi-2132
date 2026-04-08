DROP TRIGGER IF EXISTS check_booking_date;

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