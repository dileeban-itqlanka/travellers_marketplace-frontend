USE [ITQLankaAPIDB]
GO

/****** Object:  Table [dbo].[LookToBook]    Script Date: 22/11/2024 11:02:12 ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[LookToBook](
	[Id] [int] IDENTITY(1,1) NOT NULL,
	[SearchType] [nvarchar](20) NOT NULL,
	[DepartureAirport] [nvarchar](10) NOT NULL,
	[DestinationAirport] [nvarchar](10) NOT NULL,
	[DepartureDate] [datetime] NOT NULL,
	[FlexibilityDays] [int] NULL,
	[DirectFlightsOnly] [bit] NULL,
	[Class] [nvarchar](20) NULL,
	[AdultPassengers] [int] NULL,
	[ChildPassengers] [int] NULL,
	[InfantPassengers] [int] NULL,
	[SearchTimestamp] [datetime] NULL,
	[BookingStatus] [bit] NULL,
	[BookingTimestamp] [datetime] NULL,
	[PCC] [nchar](10) NULL,
	[ReturnDate] [datetime] NULL,
	[ReturnDepartureAirport] [nchar](10) NULL,
	[ReturnDestinationAirport] [nchar](10) NULL,
PRIMARY KEY CLUSTERED
(
	[Id] ASC
)WITH (PAD_INDEX = OFF, STATISTICS_NORECOMPUTE = OFF, IGNORE_DUP_KEY = OFF, ALLOW_ROW_LOCKS = ON, ALLOW_PAGE_LOCKS = ON, OPTIMIZE_FOR_SEQUENTIAL_KEY = OFF) ON [PRIMARY]
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [FlexibilityDays]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [DirectFlightsOnly]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [AdultPassengers]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [ChildPassengers]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [InfantPassengers]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT (getdate()) FOR [SearchTimestamp]
GO

ALTER TABLE [dbo].[LookToBook] ADD  DEFAULT ((0)) FOR [BookingStatus]
GO

-- Composite Index for Search Operations
CREATE NONCLUSTERED INDEX IDX_Search
ON [dbo].[LookToBook] (
    [DepartureAirport],
    [DestinationAirport],
    [DepartureDate],
    [Class],
    [DirectFlightsOnly]
);

-- Composite Index for Booking Filters
CREATE NONCLUSTERED INDEX IDX_Booking
ON [dbo].[LookToBook] (
    [BookingStatus],
    [BookingTimestamp]
);

-- Individual Index for PCC
CREATE NONCLUSTERED INDEX IDX_PCC
ON [dbo].[LookToBook] ([PCC]);

-- Individual Index for SearchTimestamp
CREATE NONCLUSTERED INDEX IDX_SearchTimestamp
ON [dbo].[LookToBook] ([SearchTimestamp]);

-- Optional: Index for Return Trips (if frequently queried)
CREATE NONCLUSTERED INDEX IDX_ReturnTrips
ON [dbo].[LookToBook] (
    [ReturnDepartureAirport],
    [ReturnDestinationAirport],
    [ReturnDate]
);
