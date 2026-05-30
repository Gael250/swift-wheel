CREATE DATABASE swiftwheel;
USE swiftwheel;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  fullname VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  phone VARCHAR(20),
  password VARCHAR(255),
  role ENUM('Customer','Driver','Fleet manager') DEFAULT 'Customer'
);

CREATE TABLE buses (
  bus_id INT AUTO_INCREMENT PRIMARY KEY,
  plate_number VARCHAR(20),
  total_seats INT
);

CREATE TABLE routes (
  route_id INT AUTO_INCREMENT PRIMARY KEY,
  source VARCHAR(100),
  destination VARCHAR(100),
  price DECIMAL(10,2)
);

CREATE TABLE schedule (
  sch_id INT AUTO_INCREMENT PRIMARY KEY,
  bus_id INT, route_id INT,
  departure_time DATETIME,
  FOREIGN KEY (bus_id) REFERENCES buses(bus_id),
  FOREIGN KEY (route_id) REFERENCES routes(route_id)
);

CREATE TABLE tickets (
  ticket_id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100),
  sch_id INT, seat_number INT,
  FOREIGN KEY (sch_id) REFERENCES schedule(sch_id)
);