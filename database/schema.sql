-- Hotels Table
CREATE TABLE Hotels (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(255) NOT NULL,
    Email NVARCHAR(255) UNIQUE NOT NULL,
    Password NVARCHAR(255) NOT NULL,
    Address NVARCHAR(MAX),
    Phone NVARCHAR(20),
    LogoUrl NVARCHAR(MAX),
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- Tables Table
CREATE TABLE [Tables] (
    Id INT PRIMARY KEY IDENTITY(1,1),
    HotelId INT FOREIGN KEY REFERENCES Hotels(Id),
    TableNumber INT NOT NULL,
    SeatCount INT DEFAULT 4,
    QRCode NVARCHAR(MAX),
    [Status] NVARCHAR(50) DEFAULT 'Available', -- Available, Ordered, Preparing, Served, Billing, Closed
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- MenuCategories Table
CREATE TABLE MenuCategories (
    Id INT PRIMARY KEY IDENTITY(1,1),
    HotelId INT FOREIGN KEY REFERENCES Hotels(Id),
    Name NVARCHAR(100) NOT NULL,
    [Order] INT DEFAULT 0,
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- MenuItems Table
CREATE TABLE MenuItems (
    Id INT PRIMARY KEY IDENTITY(1,1),
    CategoryId INT FOREIGN KEY REFERENCES MenuCategories(Id),
    Name NVARCHAR(255) NOT NULL,
    [Description] NVARCHAR(MAX),
    Price DECIMAL(10, 2) NOT NULL,
    HalfPlatePrice DECIMAL(10, 2),
    FullPlatePrice DECIMAL(10, 2),
    ImageUrl NVARCHAR(MAX),
    CookingTime INT, -- In minutes
    IsAvailable BIT DEFAULT 1,
    StockQuantity INT DEFAULT -1, -- -1 for unlimited
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- Customers Table
CREATE TABLE Customers (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Phone NVARCHAR(20) NOT NULL,
    Name NVARCHAR(255) NOT NULL,
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- Orders Table
CREATE TABLE Orders (
    Id INT PRIMARY KEY IDENTITY(1,1),
    HotelId INT FOREIGN KEY REFERENCES Hotels(Id),
    TableId INT FOREIGN KEY REFERENCES [Tables](Id),
    CustomerId INT FOREIGN KEY REFERENCES Customers(Id),
    TotalAmount DECIMAL(10, 2) NOT NULL,
    TaxAmount DECIMAL(10, 2) DEFAULT 0,
    ServiceCharge DECIMAL(10, 2) DEFAULT 0,
    GrandTotal DECIMAL(10, 2) NOT NULL,
    [Status] NVARCHAR(50) DEFAULT 'Pending', -- Pending, Accepted, Preparing, Ready, Served, Billing, Completed, Cancelled
    PaymentStatus NVARCHAR(50) DEFAULT 'Unpaid', -- Unpaid, Pending, Paid
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- OrderItems Table
CREATE TABLE OrderItems (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrderId INT FOREIGN KEY REFERENCES Orders(Id),
    MenuItemId INT FOREIGN KEY REFERENCES MenuItems(Id),
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(10, 2) NOT NULL,
    PlateType NVARCHAR(50) DEFAULT 'Full', -- Half, Full, Normal
    TotalPrice DECIMAL(10, 2) NOT NULL,
    [Status] NVARCHAR(50) DEFAULT 'Pending', -- Pending, Preparing, Prepared, Served
    CreatedAt DATETIME DEFAULT GETDATE(),
    UpdatedAt DATETIME DEFAULT GETDATE()
);

-- Payments Table
CREATE TABLE Payments (
    Id INT PRIMARY KEY IDENTITY(1,1),
    OrderId INT FOREIGN KEY REFERENCES Orders(Id),
    Amount DECIMAL(10, 2) NOT NULL,
    PaymentMethod NVARCHAR(50), -- Online, Cash
    TransactionId NVARCHAR(255),
    [Status] NVARCHAR(50),
    CreatedAt DATETIME DEFAULT GETDATE()
);

-- Inventory Table
CREATE TABLE Inventory (
    Id INT PRIMARY KEY IDENTITY(1,1),
    MenuItemId INT UNIQUE FOREIGN KEY REFERENCES MenuItems(Id),
    CurrentStock INT DEFAULT 0,
    LastUpdated DATETIME DEFAULT GETDATE()
);

-- ActivityLogs Table
CREATE TABLE ActivityLogs (
    Id INT PRIMARY KEY IDENTITY(1,1),
    HotelId INT FOREIGN KEY REFERENCES Hotels(Id),
    LogMessage NVARCHAR(MAX),
    CreatedAt DATETIME DEFAULT GETDATE()
);
