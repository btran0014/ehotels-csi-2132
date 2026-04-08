DROP TRIGGER IF EXISTS after_room_insert;
DROP TRIGGER IF EXISTS after_room_delete;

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