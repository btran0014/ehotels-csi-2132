DROP TRIGGER IF EXISTS after_hotel_insert;
DROP TRIGGER IF EXISTS after_hotel_delete;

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