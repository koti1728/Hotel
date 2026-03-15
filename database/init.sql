IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'SmartServe')
BEGIN
    CREATE DATABASE SmartServe;
    PRINT 'Database SmartServe created successfully.';
END
ELSE
BEGIN
    PRINT 'Database SmartServe already exists.';
END
GO
