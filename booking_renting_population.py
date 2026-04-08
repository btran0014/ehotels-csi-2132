import mysql.connector
import datetime
import os
from dotenv import load_dotenv

load_dotenv()
db_user = os.getenv("DB_USER")
db_password = os.getenv("DB_PASSWORD")

database = mysql.connector.connect(
    host = "localhost",
    user = db_user,
    password = db_password,
    database = "eHotelsDatabase"
)
cursor = database.cursor()

def booking_renting_populate():

    BC_chainID = "CHN1"
    BC_hotelID = f"HTL1_{BC_chainID}"
    BC_roomID = f"RM1_{BC_hotelID}"
    BC_bookingID = f"BKG1_{BC_roomID}"
    BC_customerIDType = "SIN"
    BC_customerIDNumber = "129073775"
    BC_startDate = "2026-04-02"
    BC_endDate = "2025-04-05"

    RC_rentingID = f"RTG1_{BC_roomID}"
    RC_employeeIDType = "SSN"
    RC_employeeIDNumber = "872846115"
    RC_paymentStatus = "PAID"

    sqlBookingControlled = "INSERT INTO Bookings (BookingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, StartDate, EndDate) VALUES (%s, %s, %s, %s, %s, %s, %s, %s)"
    cursor.execute(sqlBookingControlled, (BC_bookingID, BC_customerIDType, BC_customerIDNumber, BC_roomID, BC_hotelID, BC_chainID, BC_startDate, BC_endDate))

    sqlRentingControlled = "INSERT INTO Rentings (RentingID, Customer_IDType, Customer_IDNumber, RoomID, HotelID, ChainID, EmployeeIDType, EmployeeIDNumber, BookingID, PaymentStatus, StartDate, EndDate) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"
    # renting based on above booking
    cursor.execute(sqlRentingControlled, (RC_rentingID, BC_customerIDType, BC_customerIDNumber, BC_roomID, BC_hotelID, BC_chainID, RC_employeeIDType, RC_employeeIDNumber, BC_bookingID, RC_paymentStatus, BC_startDate, BC_endDate))

    database.commit()
    print(f"Database bookings and rentings populated at: {datetime.datetime.now()}")

booking_renting_populate()
cursor.close()
database.close()