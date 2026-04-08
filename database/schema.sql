SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS Rentings;
DROP TABLE IF EXISTS Bookings;
DROP TABLE IF EXISTS Room_Amenities;
DROP TABLE IF EXISTS Rooms;
DROP TABLE IF EXISTS Hotel_ContactEmails;
DROP TABLE IF EXISTS Hotel_ContactPhones;
DROP TABLE IF EXISTS Hotels;
DROP TABLE IF EXISTS Chain_ContactEmails;
DROP TABLE IF EXISTS Chain_ContactPhones;
DROP TABLE IF EXISTS Chains;
DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS Customers;
DROP TABLE IF EXISTS Records;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE Chains(
    ChainID VARCHAR(50) NOT NULL PRIMARY KEY,

    -- CentralOfficeAddress
    HouseNumber INT NOT NULL,
    StreetName VARCHAR(100) NOT NULL,
    ApartmentNumber VARCHAR(10),
    PostalCode VARCHAR(7),
    City VARCHAR(100) NOT NULL,
    Province VARCHAR(100) NOT NULL,
    Country VARCHAR(100) NOT NULL,

    NumberOfHotels INT NOT NULL,
    ChainName VARCHAR(50)
);

CREATE TABLE Chain_ContactPhones(
    ChainID VARCHAR(50) NOT NULL,
    ContactPhone VARCHAR(50) NOT NULL,

    PRIMARY KEY (ContactPhone, ChainID),
    FOREIGN KEY (ChainID) REFERENCES Chains(ChainID) ON DELETE CASCADE
);

CREATE TABLE Chain_ContactEmails(
    ChainID VARCHAR(50) NOT NULL,
    ContactEmail VARCHAR(50) NOT NULL,

    PRIMARY KEY (ContactEmail, ChainID),
    FOREIGN KEY (ChainID) REFERENCES Chains(ChainID) ON DELETE CASCADE
);

CREATE TABLE Hotels(
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    Rating DECIMAL(2,1) NOT NULL,

    NumberOfRooms INT NOT NULL,

    -- Address
    HouseNumber INT NOT NULL,
    StreetName VARCHAR(100) NOT NULL,
    ApartmentNumber VARCHAR(10),
    PostalCode VARCHAR(7),
    City VARCHAR(100) NOT NULL,
    Province VARCHAR(100) NOT NULL,
    Country VARCHAR(100) NOT NULL,

    HotelName VARCHAR(50),

    -- Hotel is a weak entity dependent on Chain
    PRIMARY KEY(HotelID, ChainID),
    FOREIGN KEY(ChainID) REFERENCES Chains(ChainID) ON DELETE CASCADE
);

CREATE TABLE Hotel_ContactPhones(
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    ContactPhone VARCHAR(50) NOT NULL,

    PRIMARY KEY (ContactPhone, HotelID, ChainID),
    FOREIGN KEY (HotelID, ChainID) REFERENCES Hotels(HotelID, ChainID) ON DELETE CASCADE
);

CREATE TABLE Hotel_ContactEmails(
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    ContactEmail VARCHAR(50) NOT NULL,
    
    PRIMARY KEY (ContactEmail, HotelID, ChainID),
    FOREIGN KEY (HotelID, ChainID) REFERENCES Hotels(HotelID, ChainID) ON DELETE CASCADE
);

CREATE TABLE Rooms(
    RoomID VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    RoomStatus VARCHAR(50) NOT NULL,
    Capacity INT NOT NULL,
    Extendable VARCHAR(50) NOT NULL,
    RoomView VARCHAR(30) NOT NULL,
    RoomCondition VARCHAR(30) NOT NULL,
    Price FLOAT NOT NULL,
    RoomNumber INT NOT NULL,

    PRIMARY KEY(RoomID, HotelID, ChainID),
    FOREIGN KEY (HotelID, ChainID) REFERENCES Hotels(HotelID, ChainID) ON DELETE CASCADE
);

CREATE TABLE Room_Amenities(
    RoomID VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    Amenity VARCHAR(100) NOT NULL,

    PRIMARY KEY(Amenity, RoomID, HotelID, ChainID),
    FOREIGN KEY (RoomID, HotelID, ChainID) REFERENCES Rooms(RoomID, HotelID, ChainID) ON DELETE CASCADE
);

CREATE TABLE Employees(
    -- EmployeeID
    IDType VARCHAR(50) NOT NULL,
    IDNumber VARCHAR(20) NOT NULL,

    -- FullName
    FirstName VARCHAR(50) NOT NULL,
    MiddleName VARCHAR(50),
    LastName VARCHAR(50) NOT NULL,

    -- Address
    HouseNumber INT NOT NULL,
    StreetName VARCHAR(100) NOT NULL,
    ApartmentNumber VARCHAR(10),
    PostalCode VARCHAR(7),
    City VARCHAR(100) NOT NULL,
    Province VARCHAR(100) NOT NULL,
    Country VARCHAR(100) NOT NULL,

    EmployeeRole VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50),
    ChainID VARCHAR(50),

    PRIMARY KEY(IDType, IDNumber, EmployeeRole, HotelID, ChainID)
);

CREATE TABLE Customers(
    -- CustomerID
    IDType VARCHAR(50) NOT NULL,
    IDNumber VARCHAR(20) NOT NULL,

    -- FullName
    FirstName VARCHAR(50) NOT NULL,
    MiddleName VARCHAR(50),
    LastName VARCHAR(50) NOT NULL,

    -- Address
    HouseNumber INT NOT NULL,
    StreetName VARCHAR(100) NOT NULL,
    ApartmentNumber VARCHAR(10),
    PostalCode VARCHAR(7),
    City VARCHAR(100) NOT NULL,
    Province VARCHAR(100) NOT NULL,
    Country VARCHAR(100) NOT NULL,

    RegistrationDate DATE NOT NULL,

    PRIMARY KEY (IDType, IDNumber)
);

CREATE TABLE Bookings(
    BookingID VARCHAR(50) NOT NULL,
    Customer_IDType VARCHAR(50) NOT NULL,
    Customer_IDNumber VARCHAR(20) NOT NULL,
    RoomID VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,

    PRIMARY KEY(BookingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID)
);

CREATE TABLE Rentings(
    RentingID VARCHAR(50) NOT NULL,
    Customer_IDType VARCHAR(50) NOT NULL,
    Customer_IDNumber VARCHAR(20) NOT NULL,
    RoomID VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,
    EmployeeIDType VARCHAR(50) NOT NULL,
    EmployeeIDNumber VARCHAR(20) NOT NULL,

    BookingID VARCHAR(50),

    PaymentStatus VARCHAR(20) NOT NULL,
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL,

    PRIMARY KEY(RentingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, EmployeeIDType, EmployeeIDNumber)
);

CREATE TABLE Records(
    RecordID VARCHAR(50) NOT NULL,

    Customer_IDType VARCHAR(50) NOT NULL,
    Customer_IDNumber VARCHAR(20) NOT NULL,
    RoomID VARCHAR(50) NOT NULL,
    HotelID VARCHAR(50) NOT NULL,
    ChainID VARCHAR(50) NOT NULL,

    -- if these are null, then it is a booking, renting otherwise
    EmployeeIDType VARCHAR(50),
    EmployeeIDNumber VARCHAR(20),

    PaymentStatus VARCHAR(20),
    StartDate DATE NOT NULL,
    EndDate DATE NOT NULL, 
    
    ArchivedDate DATE NOT NULL,

    PRIMARY KEY(RecordID, ArchivedDate)
);

