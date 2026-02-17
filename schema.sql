-- Users Table
CREATE TABLE Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(255) DEFAULT 'guard',
    createdAt DATETIME,
    updatedAt DATETIME
);

-- Gates Table
CREATE TABLE Gates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    createdAt DATETIME,
    updatedAt DATETIME
);

-- Visitors Table
CREATE TABLE Visitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(255) NOT NULL UNIQUE,
    national_id VARCHAR(255),
    company VARCHAR(255),
    createdAt DATETIME,
    updatedAt DATETIME
);

-- Visits Table
CREATE TABLE Visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pass_code VARCHAR(255) NOT NULL UNIQUE,
    checked_in_at DATETIME,
    checked_out_at DATETIME,
    userId INTEGER REFERENCES Users(id),
    gateId INTEGER REFERENCES Gates(id),
    visitorId INTEGER REFERENCES Visitors(id),
    createdAt DATETIME,
    updatedAt DATETIME
);
