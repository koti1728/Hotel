-- Enable sa and set password
ALTER LOGIN sa WITH PASSWORD = 'YourStrongPassword', CHECK_POLICY = OFF;
ALTER LOGIN sa ENABLE;
GO

-- Check if sa is enabled
SELECT name, is_disabled FROM sys.server_principals WHERE name = 'sa';
GO
