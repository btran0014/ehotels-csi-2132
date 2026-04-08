import mysql.connector
from faker import Faker
import random
import datetime
from faker.providers import ssn
import os
from dotenv import load_dotenv

load_dotenv()
db_user = os.getenv("DB_USER")
db_password = os.getenv("DB_PASSWORD")

fake = Faker()
fake.add_provider(ssn)

database = mysql.connector.connect(
    host = "localhost",
    user = db_user,
    password = db_password,
    database = "eHotelsDatabase"
)
cursor = database.cursor()


def populate():
    areaPairs = [["Victoria", "British Columbia"], ["Edmonton", "Alberta"], ["Regina", "Saskatchewan"], ["Winnipeg", "Manitoba"], ["Toronto", "Ontario"], ["Quebec City", "Quebec"], ["Fredericton", "New Brunswick"], ["Halifax", "Nova Scotia"], ["Charlottetown", "Prince Edward Island"], ["St. John's", "Newfoundland and Labrador"], ["Whitehorse", "Yukon"], ["Yellowknife", "Northwest Territories"], ["Iqaluit", "Nunavut"]]
    numberOfChains = 5
    numberOfHotelsPerChain = 14
    numberOfRoomsPerHotel = 30
    chainNames = ["Hilton", "Marriott", "Wyndham", "Fairmont", "Four Seasons"]
    numberOfEmployeesPerHotel = 2
    numberOfCustomersPerHotel = 2
    employeeRoleOptions = ["Manager", "Staff"]
    #numberOfBookingsPerHotel = 2
    #numberOfRentingsPerHotel = 2
    amenityOptions = ["TV", "Fridge", "Internet", "Safe"]

    for chainInstance in range(1, numberOfChains+1):
        randomAreaPairChain = random.choice(areaPairs)
        chainID = f"CHN{chainInstance}"
        chainName = chainNames[chainInstance-1]
        sqlChains = "INSERT INTO Chains (ChainID, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country, NumberOfHotels, ChainName) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
        cursor.execute(sqlChains, (chainID, random.randint(1, 1000), fake.street_name(), random.choice([None, "Unit A", "Unit B", "Unit C", "Unit D"]), fake.postalcode(), randomAreaPairChain[0], randomAreaPairChain[1], "Canada", numberOfHotelsPerChain, chainName))

        sqlChain_ContactPhones = "INSERT INTO Chain_ContactPhones (ChainID, ContactPhone) VALUES (%s, %s)"
        cursor.execute(sqlChain_ContactPhones, (chainID, fake.basic_phone_number()))

        sqlChain_ContactEmails = "INSERT INTO Chain_ContactEmails (ChainID, ContactEmail) VALUES (%s, %s)"
        cursor.execute(sqlChain_ContactEmails, (chainID, fake.email()))

        for hotelInstance in range(1, numberOfHotelsPerChain+1):
            randomAreaPairHotel = random.choice(areaPairs)
            hotelID = f"HTL{hotelInstance}_CHN{chainInstance}"
            hotelName = f"{chainName}'s {fake.last_name()} hotel"
            sqlHotels = "INSERT INTO Hotels (HotelID, ChainID, Rating, NumberOfRooms, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country, HotelName) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
            cursor.execute(sqlHotels, (hotelID, chainID, random.randint(1,5), numberOfRoomsPerHotel, random.randint(1, 1000), fake.street_name(), None, fake.postalcode(), randomAreaPairHotel[0], randomAreaPairHotel[1],"Canada", hotelName))
            
            sqlHotel_ContactPhones = "INSERT INTO Hotel_ContactPhones (HotelID, ChainID, ContactPhone) VALUES (%s, %s, %s)"
            cursor.execute(sqlHotel_ContactPhones, (hotelID, chainID, fake.basic_phone_number()))

            sqlHotel_ContactEmails = "INSERT INTO Hotel_ContactEmails (HotelID, ChainID, ContactEmail) VALUES (%s, %s, %s)"
            cursor.execute(sqlHotel_ContactEmails, (hotelID, chainID, fake.email()))

            for roomInstance in range(1, numberOfRoomsPerHotel+1):
                roomID = f"RM{roomInstance}_HTL{hotelInstance}_CHN{chainInstance}"
                sqlRooms = "INSERT INTO Rooms (RoomID, HotelID, ChainID, RoomStatus, Capacity, Extendable, RoomView, RoomCondition, Price, RoomNumber) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
                cursor.execute(sqlRooms, (roomID, hotelID, chainID, random.choice(["Available", "Unavailable"]), random.randint(1,5), random.choice(["Yes", "No"]), random.choice(["Sea View", "Mountain View", "No View"]), random.choice(["Perfect", "Good", "Needs Maintenance"]), random.randint(50, 150), roomInstance))
                
                amenityToggle = random.choice([0, 1])
                if amenityToggle == 1:
                    for amenityInstance in range(0, random.randint(1, 4)):
                        sqlRoom_Amenities = "INSERT INTO Room_Amenities (RoomID, HotelID, ChainID, Amenity) VALUES (%s, %s, %s, %s)"
                        cursor.execute(sqlRoom_Amenities, (roomID, hotelID, chainID, amenityOptions[amenityInstance]))

            for employeeInstance in range(1, numberOfEmployeesPerHotel+1):
                sqlEmployees = "INSERT INTO Employees (IDType, IDNumber, FirstName, MiddleName, LastName, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country, EmployeeRole, HotelID, ChainID) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
                cursor.execute(sqlEmployees, (random.choice(["SSN", "SIN"]), random.randint(100000000, 999999999), fake.first_name(), random.choice([None, fake.first_name()]), fake.last_name(), random.randint(1, 1000), fake.street_name(), random.choice([None, "Unit A", "Unit B", "Unit C", "Unit D"]), fake.postalcode(), randomAreaPairHotel[0], randomAreaPairHotel[1], "Canada", employeeRoleOptions[employeeInstance-1] ,hotelID, chainID))
            
            for customerInstance in range (1, numberOfCustomersPerHotel+1):
                sqlCustomers = "INSERT INTO Customers (IDType, IDNumber, FirstName, MiddleName, LastName, HouseNumber, StreetName, ApartmentNumber, PostalCode, City, Province, Country, RegistrationDate) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
                cursor.execute(sqlCustomers, (random.choice(["SSN", "SIN", "Drivers License"]), random.randint(100000000, 999999999), fake.first_name(), random.choice([None, fake.first_name()]), fake.last_name(), random.randint(1, 1000), fake.street_name(), random.choice([None, "Unit A", "Unit B", "Unit C", "Unit D"]), fake.postalcode(), fake.city(), fake.state(), fake.country(), fake.date_this_decade() ))


    database.commit()
    print(f"Database populated at: {datetime.datetime.now()}")


populate()
cursor.close()
database.close()