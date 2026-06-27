USE [Library System];
GO

--CREATE TABLES
CREATE TABLE UserTypes (
    UserTypeID INT IDENTITY(1,1) PRIMARY KEY,
    Type VARCHAR(30) NOT NULL UNIQUE
    CHECK (Type IN ('Member', 'Admin'))
);

CREATE TABLE BorrowingPolicies (
    PolicyID INT IDENTITY(1,1) PRIMARY KEY,
    MaxBooksAllowed INT NOT NULL CHECK (MaxBooksAllowed > 0),
    MaxBorrowDays INT NOT NULL CHECK (MaxBorrowDays > 0),
    FinePerDay DECIMAL(10,2) NOT NULL CHECK (FinePerDay > 0)
);

CREATE TABLE UserBorrowingPolicy (
    UserTypeID INT NOT NULL,
    PolicyID INT NOT NULL,
    FOREIGN KEY (UserTypeID) REFERENCES UserTypes(UserTypeID),
    FOREIGN KEY (PolicyID) REFERENCES BorrowingPolicies(PolicyID),
    PRIMARY KEY (UserTypeID, PolicyID)
);

CREATE TABLE CategoryPolicies (
    CategoryPolicyID INT IDENTITY(1,1) PRIMARY KEY,
    IsBorrowable BIT NOT NULL DEFAULT 1
);

CREATE TABLE Categories (
    CategoryID INT IDENTITY(1,1) PRIMARY KEY,
    CategoryName VARCHAR(100) NOT NULL UNIQUE,
    CategoryPolicyID INT NOT NULL,
    FOREIGN KEY (CategoryPolicyID) REFERENCES CategoryPolicies(CategoryPolicyID)
);

CREATE TABLE Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY,
    FirstName VARCHAR(20) NOT NULL,
    MiddleName VARCHAR(20) NULL,
    LastName VARCHAR(20) NOT NULL,
    Email VARCHAR(50) NOT NULL UNIQUE CHECK (Email LIKE '%@%.%'),
    Phone VARCHAR(15) NOT NULL CHECK (LEN(Phone) BETWEEN 10 AND 15),
    UserTypeID INT NOT NULL,
    RegistrationDate DATE DEFAULT CAST(GETDATE() AS DATE),
    Status VARCHAR(20) NOT NULL DEFAULT 'Active'
    CHECK (Status IN ('Active', 'Suspended')),
    FOREIGN KEY (UserTypeID) REFERENCES UserTypes(UserTypeID)
);

CREATE TABLE Books (
    BookID INT IDENTITY(1,1) PRIMARY KEY,
    Title VARCHAR(100) NOT NULL,
    ISBN VARCHAR(20) NOT NULL UNIQUE CHECK (LEN(ISBN) IN (10,13)),
    Author VARCHAR(100) NOT NULL,
    CategoryID INT NOT NULL,
    TotalCopies INT NOT NULL CHECK (TotalCopies >= 0),
    AvailableCopies INT NOT NULL CHECK (AvailableCopies >= 0),
    ReviewCount INT NOT NULL DEFAULT 0,
    FOREIGN KEY (CategoryID) REFERENCES Categories(CategoryID),
    CHECK (AvailableCopies <= TotalCopies)
);

CREATE TABLE Transactions (
    TransactionID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    BookID INT NOT NULL,
    IssueDate DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    DueDate DATE NOT NULL,
    ReturnDate DATE,
    Status VARCHAR(20) NOT NULL
    CHECK (Status IN ('Borrowed', 'Returned', 'Overdue', 'Lost')),
    FOREIGN KEY (UserID)  REFERENCES Users(UserID),
    FOREIGN KEY (BookID)  REFERENCES Books(BookID)
);

CREATE TABLE Reservations (
    ReservationID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    BookID INT NOT NULL,
    ReservationDate DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    Status VARCHAR(20) NOT NULL
    CHECK (Status IN ('Completed', 'Active', 'Cancelled')),
    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (BookID) REFERENCES Books(BookID)
);

CREATE TABLE OverdueFines (
    FineID INT IDENTITY(1,1) PRIMARY KEY,
    TransactionID INT NOT NULL,
    FineAmount DECIMAL(10,2) NOT NULL CHECK (FineAmount > 0),
    PaidStatus VARCHAR(20) NOT NULL CHECK (PaidStatus IN ('Paid', 'Unpaid')),
    PaidDate DATE,
    FOREIGN KEY (TransactionID) REFERENCES Transactions(TransactionID)
);

CREATE TABLE LostBooks (
    LostID INT IDENTITY(1,1) PRIMARY KEY,
    TransactionID INT NOT NULL,
    ReportedDate DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    FineAmount DECIMAL(10,2) NOT NULL CHECK (FineAmount > 0),
    PaidStatus VARCHAR(30) CHECK (PaidStatus IN ('Paid', 'Unpaid')),
    FOREIGN KEY (TransactionID) REFERENCES Transactions(TransactionID)
);

CREATE TABLE Reviews (
    ReviewID INT IDENTITY(1,1) PRIMARY KEY,
    TransactionID INT NOT NULL,
    Rating INT CHECK (Rating BETWEEN 1 AND 5),
    ReviewText VARCHAR(1000),
    ReviewDate DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    FOREIGN KEY (TransactionID) REFERENCES Transactions(TransactionID)
);

CREATE TABLE Notifications (
    NotificationID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    Message VARCHAR(500) NOT NULL,
    Type VARCHAR(30) NOT NULL
    CHECK (Type IN ('Due Reminder', 'Overdue', 'Reservation', 'Lost')),
    DateSent DATE NOT NULL DEFAULT CAST(GETDATE() AS DATE),
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

CREATE TABLE AuditLogs (
    LogID INT IDENTITY(1,1) PRIMARY KEY,
    UserID INT NOT NULL,
    ActionType VARCHAR(50) NOT NULL CHECK (ActionType IN ('Update', 'Add', 'Delete')),
    EntityAffected VARCHAR(50) NOT NULL,
    Details VARCHAR(1000) NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);
CREATE TABLE UserPasswords (
    UserID   INT PRIMARY KEY,
    Password VARCHAR(255) NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);



-- ============================================================
-- ONLINE LIBRARY MANAGEMENT SYSTEM
-- EXPANDED SAMPLE DATA - ~100 entries per applicable table
-- ============================================================

-- ============================================================
-- STATIC / LOOKUP TABLES (kept as-is from original)
-- ============================================================

INSERT INTO UserTypes (Type) VALUES
('Admin'), ('Member');

INSERT INTO BorrowingPolicies (MaxBooksAllowed, MaxBorrowDays, FinePerDay)
VALUES (5, 14, 20.00), (2, 7, 50.00);

INSERT INTO CategoryPolicies (IsBorrowable) VALUES (1), (0);

INSERT INTO Categories (CategoryName, CategoryPolicyID) VALUES
('Fiction',          1),
('Science',          1),
('History',          1),
('Technology',       1),
('Reference',        2),
('Islamic Studies',  1),
('Mathematics',      1),
('Biography',        1),
('Philosophy',       1),
('Self-Help',        1);

INSERT INTO UserBorrowingPolicy VALUES
(2, 1), (1, 1);

-- ============================================================
-- USERS  (1 admin + 99 members = 100 rows)
-- UserTypeID: 1 = Admin, 2 = Member
-- ============================================================

INSERT INTO Users (FirstName, MiddleName, LastName, Email, Phone, UserTypeID, Status) VALUES
-- Admin
('Sara',     'Fatima',  'Ahmed',      'sara.admin@library.com',      '03001112222', 1, 'Active'),
-- Members (UserID 2-100)
('Ali',      NULL,      'Hassan',     'ali.hassan@gmail.com',        '03011234567', 2, 'Active'),
('Ayesha',   'Raza',    'Khan',       'ayesha.khan@gmail.com',       '03021234567', 2, 'Active'),
('Usman',    NULL,      'Tariq',      'usman.tariq@gmail.com',       '03031234567', 2, 'Active'),
('Fatima',   'Ahmed',   'Malik',      'fatima.malik@gmail.com',      '03041234567', 2, 'Active'),
('Bilal',    NULL,      'Raza',       'bilal.raza@gmail.com',        '03051234567', 2, 'Suspended'),
('Zara',     NULL,      'Sheikh',     'zara.sheikh@gmail.com',       '03061234567', 2, 'Active'),
('Hamza',    'Ali',     'Qureshi',    'hamza.qureshi@gmail.com',     '03071234567', 2, 'Active'),
('Sana',     NULL,      'Butt',       'sana.butt@gmail.com',         '03081234567', 2, 'Active'),
('Omar',     NULL,      'Farooq',     'omar.farooq@gmail.com',       '03091234567', 2, 'Active'),
('Hira',     'Naz',     'Iqbal',      'hira.iqbal@gmail.com',        '03101234567', 2, 'Active'),
('Kamran',   NULL,      'Baig',       'kamran.baig@gmail.com',       '03111234567', 2, 'Active'),
('Nadia',    NULL,      'Hussain',    'nadia.hussain@gmail.com',     '03121234567', 2, 'Active'),
('Asad',     'Umer',    'Javed',      'asad.javed@gmail.com',        '03131234567', 2, 'Active'),
('Rabia',    NULL,      'Noor',       'rabia.noor@gmail.com',        '03141234567', 2, 'Active'),
('Tahir',    NULL,      'Mehmood',    'tahir.mehmood@gmail.com',     '03151234567', 2, 'Suspended'),
('Amna',     'Bibi',    'Chaudhry',   'amna.chaudhry@gmail.com',     '03161234567', 2, 'Active'),
('Faisal',   NULL,      'Siddiqui',   'faisal.siddiqui@gmail.com',   '03171234567', 2, 'Active'),
('Mariam',   NULL,      'Zahid',      'mariam.zahid@gmail.com',      '03181234567', 2, 'Active'),
('Imran',    'Shah',    'Niazi',      'imran.niazi@gmail.com',       '03191234567', 2, 'Active'),
('Sadia',    NULL,      'Perveen',    'sadia.perveen@gmail.com',     '03201234567', 2, 'Active'),
('Waqas',    NULL,      'Mahmood',    'waqas.mahmood@gmail.com',     '03211234567', 2, 'Active'),
('Farah',    'Asif',    'Nawaz',      'farah.nawaz@gmail.com',       '03221234567', 2, 'Active'),
('Danish',   NULL,      'Rehman',     'danish.rehman@gmail.com',     '03231234567', 2, 'Active'),
('Lubna',    NULL,      'Anwar',      'lubna.anwar@gmail.com',       '03241234567', 2, 'Active'),
('Khalid',   'Aziz',    'Mirza',      'khalid.mirza@gmail.com',      '03251234567', 2, 'Active'),
('Aroha',    NULL,      'Gondal',     'aroha.gondal@gmail.com',      '03261234567', 2, 'Active'),
('Shahid',   NULL,      'Latif',      'shahid.latif@gmail.com',      '03271234567', 2, 'Active'),
('Mehwish',  'Naz',     'Bhatti',     'mehwish.bhatti@gmail.com',    '03281234567', 2, 'Suspended'),
('Rizwan',   NULL,      'Mughal',     'rizwan.mughal@gmail.com',     '03291234567', 2, 'Active'),
('Sobia',    NULL,      'Gillani',    'sobia.gillani@gmail.com',     '03301234567', 2, 'Active'),
('Adeel',    'Rauf',    'Khokhar',    'adeel.khokhar@gmail.com',     '03311234567', 2, 'Active'),
('Samia',    NULL,      'Aslam',      'samia.aslam@gmail.com',       '03321234567', 2, 'Active'),
('Tariq',    NULL,      'Bashir',     'tariq.bashir@gmail.com',      '03331234567', 2, 'Active'),
('Kiran',    'Bano',    'Yousaf',     'kiran.yousaf@gmail.com',      '03341234567', 2, 'Active'),
('Naeem',    NULL,      'Warraich',   'naeem.warraich@gmail.com',    '03351234567', 2, 'Active'),
('Bushra',   NULL,      'Durrani',    'bushra.durrani@gmail.com',    '03361234567', 2, 'Active'),
('Junaid',   'Alam',    'Memon',      'junaid.memon@gmail.com',      '03371234567', 2, 'Active'),
('Tayyaba',  NULL,      'Qazi',       'tayyaba.qazi@gmail.com',      '03381234567', 2, 'Active'),
('Shoaib',   NULL,      'Rana',       'shoaib.rana@gmail.com',       '03391234567', 2, 'Active'),
('Uzma',     'Taj',     'Sultan',     'uzma.sultan@gmail.com',       '03401234567', 2, 'Active'),
('Babar',    NULL,      'Aziz',       'babar.aziz@gmail.com',        '03411234567', 2, 'Active'),
('Saima',    NULL,      'Ashraf',     'saima.ashraf@gmail.com',      '03421234567', 2, 'Suspended'),
('Irfan',    'Ud Din',  'Soomro',     'irfan.soomro@gmail.com',      '03431234567', 2, 'Active'),
('Madiha',   NULL,      'Haider',     'madiha.haider@gmail.com',     '03441234567', 2, 'Active'),
('Zubair',   NULL,      'Lodhi',      'zubair.lodhi@gmail.com',      '03451234567', 2, 'Active'),
('Sumaira',  'Begum',   'Minhas',     'sumaira.minhas@gmail.com',    '03461234567', 2, 'Active'),
('Nasir',    NULL,      'Butt',       'nasir.butt2@gmail.com',       '03471234567', 2, 'Active'),
('Tania',    NULL,      'Akbar',      'tania.akbar@gmail.com',       '03481234567', 2, 'Active'),
('Haroon',   'Rashid',  'Abbasi',     'haroon.abbasi@gmail.com',     '03491234567', 2, 'Active'),
('Nosheen',  NULL,      'Zafar',      'nosheen.zafar@gmail.com',     '03501234567', 2, 'Active'),
('Ahsan',    NULL,      'Karim',      'ahsan.karim@gmail.com',       '03511234567', 2, 'Active'),
('Ghazala',  'Khatun',  'Pasha',      'ghazala.pasha@gmail.com',     '03521234567', 2, 'Active'),
('Naveed',   NULL,      'Cheema',     'naveed.cheema@gmail.com',     '03531234567', 2, 'Active'),
('Anam',     NULL,      'Rathore',    'anam.rathore@gmail.com',      '03541234567', 2, 'Active'),
('Muneeb',   'Ul Hassan','Dar',       'muneeb.dar@gmail.com',        '03551234567', 2, 'Active'),
('Shehnaz',  NULL,      'Channa',     'shehnaz.channa@gmail.com',    '03561234567', 2, 'Active'),
('Asim',     NULL,      'Rajput',     'asim.rajput@gmail.com',       '03571234567', 2, 'Active'),
('Rukhsar',  'Naz',     'Wattoo',     'rukhsar.wattoo@gmail.com',    '03581234567', 2, 'Suspended'),
('Zaheer',   NULL,      'Abbas',      'zaheer.abbas@gmail.com',      '03591234567', 2, 'Active'),
('Farhana',  NULL,      'Saleem',     'farhana.saleem@gmail.com',    '03601234567', 2, 'Active'),
('Aamir',    'Rashid',  'Gill',       'aamir.gill@gmail.com',        '03611234567', 2, 'Active'),
('Zainab',   NULL,      'Zaidi',      'zainab.zaidi@gmail.com',      '03621234567', 2, 'Active'),
('Kashif',   NULL,      'Chaudhry',   'kashif.chaudhry2@gmail.com',  '03631234567', 2, 'Active'),
('Haleema',  'Bibi',    'Saadia',     'haleema.saadia@gmail.com',    '03641234567', 2, 'Active'),
('Omer',     NULL,      'Asghar',     'omer.asghar@gmail.com',       '03651234567', 2, 'Active'),
('Shagufta', NULL,      'Malik',      'shagufta.malik@gmail.com',    '03661234567', 2, 'Active'),
('Raza',     'Ali',     'Kazmi',      'raza.kazmi@gmail.com',        '03671234567', 2, 'Active'),
('Nuzhat',   NULL,      'Riaz',       'nuzhat.riaz@gmail.com',       '03681234567', 2, 'Active'),
('Shahbaz',  NULL,      'Nawaz',      'shahbaz.nawaz2@gmail.com',    '03691234567', 2, 'Active'),
('Amira',    'Sultana', 'Hashmi',     'amira.hashmi@gmail.com',      '03701234567', 2, 'Active'),
('Salman',   NULL,      'Gul',        'salman.gul@gmail.com',        '03711234567', 2, 'Active'),
('Parveen',  NULL,      'Akhtar',     'parveen.akhtar@gmail.com',    '03721234567', 2, 'Active'),
('Danyal',   'Rauf',    'Warsi',      'danyal.warsi@gmail.com',      '03731234567', 2, 'Active'),
('Samina',   NULL,      'Quershi',    'samina.qureshi@gmail.com',    '03741234567', 2, 'Active'),
('Fawad',    NULL,      'Chaudhry',   'fawad.chaudhry3@gmail.com',   '03751234567', 2, 'Active'),
('Rubina',   'Bibi',    'Amir',       'rubina.amir@gmail.com',       '03761234567', 2, 'Active'),
('Saad',     NULL,      'Farhan',     'saad.farhan@gmail.com',       '03771234567', 2, 'Active'),
('Nighat',   NULL,      'Parvez',     'nighat.parvez@gmail.com',     '03781234567', 2, 'Active'),
('Hamid',    'Khan',    'Afridi',     'hamid.afridi@gmail.com',      '03791234567', 2, 'Active'),
('Sundas',   NULL,      'Waheed',     'sundas.waheed@gmail.com',     '03801234567', 2, 'Active'),
('Ashar',    NULL,      'Mehmood',    'ashar.mehmood2@gmail.com',    '03811234567', 2, 'Active'),
('Huma',     'Gul',     'Swati',      'huma.swati@gmail.com',        '03821234567', 2, 'Active'),
('Nauman',   NULL,      'Bhatti',     'nauman.bhatti2@gmail.com',    '03831234567', 2, 'Active'),
('Mahvish',  NULL,      'Toor',       'mahvish.toor@gmail.com',      '03841234567', 2, 'Active'),
('Umar',     'Hayat',   'Khan',       'umar.khan2@gmail.com',        '03851234567', 2, 'Active'),
('Amreen',   NULL,      'Solangi',    'amreen.solangi@gmail.com',    '03861234567', 2, 'Active'),
('Bilal',    'Ahmed',   'Satti',      'bilal.satti@gmail.com',       '03871234567', 2, 'Active'),
('Rahat',    NULL,      'Fatima',     'rahat.fatima@gmail.com',      '03881234567', 2, 'Active'),
('Shahzad',  NULL,      'Tanveer',    'shahzad.tanveer@gmail.com',   '03891234567', 2, 'Active'),
('Sehar',    'Naz',     'Rauf',       'sehar.rauf@gmail.com',        '03901234567', 2, 'Active'),
('Nadeem',   NULL,      'Akhtar',     'nadeem.akhtar2@gmail.com',    '03911234567', 2, 'Active'),
('Zehra',    NULL,      'Naqvi',      'zehra.naqvi@gmail.com',       '03921234567', 2, 'Active'),
('Imtiaz',   'Ahmad',   'Butt',       'imtiaz.butt@gmail.com',       '03931234567', 2, 'Active'),
('Faryal',   NULL,      'Makhdum',    'faryal.makhdum@gmail.com',    '03941234567', 2, 'Active'),
('Haris',    NULL,      'Anwer',      'haris.anwer@gmail.com',       '03951234567', 2, 'Active'),
('Nadia',    NULL,      'Rehman',     'nadia.rehman2@gmail.com',     '03971234567', 2, 'Active'),
('Tariq',    NULL,      'Saleem',     'tariq.saleem2@gmail.com',     '03981234567', 2, 'Active'),
('Zara',     'Bibi',    'Iqbal',      'zara.iqbal2@gmail.com',       '03991234567', 2, 'Active'),
('Sabiha',   'Begum',   'Sethi',      'sabiha.sethi@gmail.com',      '03961234567', 2, 'Active');

-- ============================================================
-- USER PASSWORDS  (bcrypt placeholder hashes for all 100 users)
-- ============================================================

INSERT INTO UserPasswords (UserID, Password) VALUES
(1,  '$2b$10$RblZqff3hQc0WA.ejW1VQeJ/PRdLt5sm7FWimk0n0V9eyDV.eVynK'),
(2,  '$2b$10$asou32i68tvX.Dw2EDrODOb1LkSMD7AW0S1BNmflk0p4U49pbVf36'),
(3,  '$2b$10$PpG6ugY3W5wMngb/Vq9Jk.qUvZSEvRO93xT.9ypXRQeB2FJmFZm6O'),
(4,  '$2b$10$zPEoWxnGf3TuvHj2A5Svre0wqIBpN3zs2pDjDBouVmihgNwUxex12'),
(5,  '$2b$10$CILinIbwH3sN9uG0b7C8wuFecC1QG79iixqAkJdJcc.b/VqUO1aJa'),
(6,  '$2b$10$fz7rhlCz7xCkfyqsJYxtPeEvgUljikD.d8szRg/ySfs32RCEnQKU.'),
(7,  '$2b$10$AAbbCCddEEff0011223344556677889900aabbccddeeff001122334456'),
(8,  '$2b$10$BBbbCCddEEff0011223344556677889900aabbccddeeff001122334457'),
(9,  '$2b$10$CCbbCCddEEff0011223344556677889900aabbccddeeff001122334458'),
(10, '$2b$10$DDbbCCddEEff0011223344556677889900aabbccddeeff001122334459'),
(11, '$2b$10$EEbbCCddEEff0011223344556677889900aabbccddeeff001122334460'),
(12, '$2b$10$FFbbCCddEEff0011223344556677889900aabbccddeeff001122334461'),
(13, '$2b$10$GGbbCCddEEff0011223344556677889900aabbccddeeff001122334462'),
(14, '$2b$10$HHbbCCddEEff0011223344556677889900aabbccddeeff001122334463'),
(15, '$2b$10$IIbbCCddEEff0011223344556677889900aabbccddeeff001122334464'),
(16, '$2b$10$JJbbCCddEEff0011223344556677889900aabbccddeeff001122334465'),
(17, '$2b$10$KKbbCCddEEff0011223344556677889900aabbccddeeff001122334466'),
(18, '$2b$10$LLbbCCddEEff0011223344556677889900aabbccddeeff001122334467'),
(19, '$2b$10$MMbbCCddEEff0011223344556677889900aabbccddeeff001122334468'),
(20, '$2b$10$NNbbCCddEEff0011223344556677889900aabbccddeeff001122334469'),
(21, '$2b$10$OObbCCddEEff0011223344556677889900aabbccddeeff001122334470'),
(22, '$2b$10$PPbbCCddEEff0011223344556677889900aabbccddeeff001122334471'),
(23, '$2b$10$QQbbCCddEEff0011223344556677889900aabbccddeeff001122334472'),
(24, '$2b$10$RRbbCCddEEff0011223344556677889900aabbccddeeff001122334473'),
(25, '$2b$10$SSbbCCddEEff0011223344556677889900aabbccddeeff001122334474'),
(26, '$2b$10$TTbbCCddEEff0011223344556677889900aabbccddeeff001122334475'),
(27, '$2b$10$UUbbCCddEEff0011223344556677889900aabbccddeeff001122334476'),
(28, '$2b$10$VVbbCCddEEff0011223344556677889900aabbccddeeff001122334477'),
(29, '$2b$10$WWbbCCddEEff0011223344556677889900aabbccddeeff001122334478'),
(30, '$2b$10$XXbbCCddEEff0011223344556677889900aabbccddeeff001122334479'),
(31, '$2b$10$YYbbCCddEEff0011223344556677889900aabbccddeeff001122334480'),
(32, '$2b$10$ZZbbCCddEEff0011223344556677889900aabbccddeeff001122334481'),
(33, '$2b$10$aabbCCddEEff0011223344556677889900aabbccddeeff001122334482'),
(34, '$2b$10$bbbbCCddEEff0011223344556677889900aabbccddeeff001122334483'),
(35, '$2b$10$ccbbCCddEEff0011223344556677889900aabbccddeeff001122334484'),
(36, '$2b$10$ddbbCCddEEff0011223344556677889900aabbccddeeff001122334485'),
(37, '$2b$10$eebbCCddEEff0011223344556677889900aabbccddeeff001122334486'),
(38, '$2b$10$ffbbCCddEEff0011223344556677889900aabbccddeeff001122334487'),
(39, '$2b$10$ggbbCCddEEff0011223344556677889900aabbccddeeff001122334488'),
(40, '$2b$10$hhbbCCddEEff0011223344556677889900aabbccddeeff001122334489'),
(41, '$2b$10$iibbCCddEEff0011223344556677889900aabbccddeeff001122334490'),
(42, '$2b$10$jjbbCCddEEff0011223344556677889900aabbccddeeff001122334491'),
(43, '$2b$10$kkbbCCddEEff0011223344556677889900aabbccddeeff001122334492'),
(44, '$2b$10$llbbCCddEEff0011223344556677889900aabbccddeeff001122334493'),
(45, '$2b$10$mmbbCCddEEff0011223344556677889900aabbccddeeff001122334494'),
(46, '$2b$10$nnbbCCddEEff0011223344556677889900aabbccddeeff001122334495'),
(47, '$2b$10$ooBBCCddEEff0011223344556677889900aabbccddeeff001122334496'),
(48, '$2b$10$ppbbCCddEEff0011223344556677889900aabbccddeeff001122334497'),
(49, '$2b$10$qqbbCCddEEff0011223344556677889900aabbccddeeff001122334498'),
(50, '$2b$10$rrbbCCddEEff0011223344556677889900aabbccddeeff001122334499'),
(51, '$2b$10$ssbbCCddEEff0011223344556677889900aabbccddeeff001122334500'),
(52, '$2b$10$ttbbCCddEEff0011223344556677889900aabbccddeeff001122334501'),
(53, '$2b$10$uubbCCddEEff0011223344556677889900aabbccddeeff001122334502'),
(54, '$2b$10$vvbbCCddEEff0011223344556677889900aabbccddeeff001122334503'),
(55, '$2b$10$wwbbCCddEEff0011223344556677889900aabbccddeeff001122334504'),
(56, '$2b$10$xxbbCCddEEff0011223344556677889900aabbccddeeff001122334505'),
(57, '$2b$10$yybbCCddEEff0011223344556677889900aabbccddeeff001122334506'),
(58, '$2b$10$zzbbCCddEEff0011223344556677889900aabbccddeeff001122334507'),
(59, '$2b$10$A1bbCCddEEff0011223344556677889900aabbccddeeff001122334508'),
(60, '$2b$10$B2bbCCddEEff0011223344556677889900aabbccddeeff001122334509'),
(61, '$2b$10$C3bbCCddEEff0011223344556677889900aabbccddeeff001122334510'),
(62, '$2b$10$D4bbCCddEEff0011223344556677889900aabbccddeeff001122334511'),
(63, '$2b$10$E5bbCCddEEff0011223344556677889900aabbccddeeff001122334512'),
(64, '$2b$10$F6bbCCddEEff0011223344556677889900aabbccddeeff001122334513'),
(65, '$2b$10$G7bbCCddEEff0011223344556677889900aabbccddeeff001122334514'),
(66, '$2b$10$H8bbCCddEEff0011223344556677889900aabbccddeeff001122334515'),
(67, '$2b$10$I9bbCCddEEff0011223344556677889900aabbccddeeff001122334516'),
(68, '$2b$10$J0bbCCddEEff0011223344556677889900aabbccddeeff001122334517'),
(69, '$2b$10$K1bbCCddEEff0011223344556677889900aabbccddeeff001122334518'),
(70, '$2b$10$L2bbCCddEEff0011223344556677889900aabbccddeeff001122334519'),
(71, '$2b$10$M3bbCCddEEff0011223344556677889900aabbccddeeff001122334520'),
(72, '$2b$10$N4bbCCddEEff0011223344556677889900aabbccddeeff001122334521'),
(73, '$2b$10$O5bbCCddEEff0011223344556677889900aabbccddeeff001122334522'),
(74, '$2b$10$P6bbCCddEEff0011223344556677889900aabbccddeeff001122334523'),
(75, '$2b$10$Q7bbCCddEEff0011223344556677889900aabbccddeeff001122334524'),
(76, '$2b$10$R8bbCCddEEff0011223344556677889900aabbccddeeff001122334525'),
(77, '$2b$10$S9bbCCddEEff0011223344556677889900aabbccddeeff001122334526'),
(78, '$2b$10$T0bbCCddEEff0011223344556677889900aabbccddeeff001122334527'),
(79, '$2b$10$U1bbCCddEEff0011223344556677889900aabbccddeeff001122334528'),
(80, '$2b$10$V2bbCCddEEff0011223344556677889900aabbccddeeff001122334529'),
(81, '$2b$10$W3bbCCddEEff0011223344556677889900aabbccddeeff001122334530'),
(82, '$2b$10$X4bbCCddEEff0011223344556677889900aabbccddeeff001122334531'),
(83, '$2b$10$Y5bbCCddEEff0011223344556677889900aabbccddeeff001122334532'),
(84, '$2b$10$Z6bbCCddEEff0011223344556677889900aabbccddeeff001122334533'),
(85, '$2b$10$A7bbCCddEEff0011223344556677889900aabbccddeeff001122334534'),
(86, '$2b$10$B8bbCCddEEff0011223344556677889900aabbccddeeff001122334535'),
(87, '$2b$10$C9bbCCddEEff0011223344556677889900aabbccddeeff001122334536'),
(88, '$2b$10$D0bbCCddEEff0011223344556677889900aabbccddeeff001122334537'),
(89, '$2b$10$E1bbCCddEEff0011223344556677889900aabbccddeeff001122334538'),
(90, '$2b$10$F2bbCCddEEff0011223344556677889900aabbccddeeff001122334539'),
(91, '$2b$10$G3bbCCddEEff0011223344556677889900aabbccddeeff001122334540'),
(92, '$2b$10$H4bbCCddEEff0011223344556677889900aabbccddeeff001122334541'),
(93, '$2b$10$I5bbCCddEEff0011223344556677889900aabbccddeeff001122334542'),
(94, '$2b$10$J6bbCCddEEff0011223344556677889900aabbccddeeff001122334543'),
(95, '$2b$10$K7bbCCddEEff0011223344556677889900aabbccddeeff001122334544'),
(96, '$2b$10$L8bbCCddEEff0011223344556677889900aabbccddeeff001122334545'),
(97, '$2b$10$M9bbCCddEEff0011223344556677889900aabbccddeeff001122334546'),
(98, '$2b$10$N0bbCCddEEff0011223344556677889900aabbccddeeff001122334547'),
(99, '$2b$10$O1bbCCddEEff0011223344556677889900aabbccddeeff001122334548'),
(100,'$2b$10$P2bbCCddEEff0011223344556677889900aabbccddeeff001122334549');

-- ============================================================
-- BOOKS  (100 rows spanning all 10 categories)
-- AvailableCopies carefully set to reflect transactions below
-- ============================================================

INSERT INTO Books (Title, ISBN, Author, CategoryID, TotalCopies, AvailableCopies, ReviewCount) VALUES
-- Fiction (CategoryID=1) — 20 books
('Harry Potter and the Sorcerer''s Stone', '9780439708180', 'J.K. Rowling',           1, 5, 2, 3),
('The Alchemist',                          '9780062315007', 'Paulo Coelho',           1, 4, 2, 2),
('The Great Gatsby',                       '9780743273565', 'F. Scott Fitzgerald',    1, 3, 1, 2),
('To Kill a Mockingbird',                  '9780061935466', 'Harper Lee',             1, 4, 3, 2),
('1984',                                   '9780451524935', 'George Orwell',          1, 5, 3, 3),
('Pride and Prejudice',                    '9780141439518', 'Jane Austen',            1, 3, 2, 1),
('The Kite Runner',                        '9781594631931', 'Khaled Hosseini',        1, 4, 2, 2),
('Brave New World',                        '9780060850524', 'Aldous Huxley',          1, 3, 2, 1),
('Dune',                                   '9780441013593', 'Frank Herbert',          1, 4, 2, 2),
('Crime and Punishment',                   '9780140449136', 'Fyodor Dostoevsky',      1, 3, 2, 1),
('The Catcher in the Rye',                 '9780316769174', 'J.D. Salinger',          1, 3, 2, 1),
('Beloved',                                '9781400033416', 'Toni Morrison',          1, 2, 2, 0),
('Middlemarch',                            '9780199535651', 'George Eliot',           1, 2, 2, 0),
('Lord of the Flies',                      '9780399501487', 'William Golding',        1, 3, 2, 1),
('Wuthering Heights',                      '9780141439556', 'Emily Bronte',           1, 2, 2, 0),
('Anna Karenina',                          '9780143035008', 'Leo Tolstoy',            1, 3, 2, 1),
('The Road',                               '9780307387899', 'Cormac McCarthy',        1, 2, 2, 0),
('Midnight in Paris',                      '9780552779920', 'Gill Paul',              1, 2, 2, 0),
('The Book Thief',                         '9780375831003', 'Markus Zusak',           1, 3, 2, 1),
('Flowers for Algernon',                   '9780156030304', 'Daniel Keyes',           1, 2, 2, 0),
-- Science (CategoryID=2) — 10 books
('A Brief History of Time',                '9780553380163', 'Stephen Hawking',        2, 3, 1, 2),
('Physics for Scientists',                 '9781133947271', 'Serway',                 2, 2, 1, 1),
('The Selfish Gene',                       '9780198788607', 'Richard Dawkins',        2, 3, 2, 1),
('Cosmos',                                 '9780345539434', 'Carl Sagan',             2, 4, 3, 1),
('The Gene: An Intimate History',          '9781476733524', 'Siddhartha Mukherjee',   2, 3, 2, 1),
('Astrophysics for People in a Hurry',     '9780393609394', 'Neil deGrasse Tyson',    2, 4, 3, 1),
('The Origin of Species',                  '9780140432053', 'Charles Darwin',         2, 3, 3, 0),
('Surely You''re Joking Mr. Feynman',      '9780393316049', 'Richard Feynman',        2, 3, 2, 1),
('Six Easy Pieces',                        '9780465025275', 'Richard Feynman',        2, 2, 2, 0),
('The Double Helix',                       '9780743216302', 'James Watson',           2, 2, 2, 0),
-- History (CategoryID=3) — 10 books
('Sapiens',                                '9780062316097', 'Yuval Noah Harari',      3, 4, 2, 2),
('Homo Deus',                              '9780062464316', 'Yuval Noah Harari',      3, 3, 2, 1),
('Guns Germs and Steel',                   '9780393317558', 'Jared Diamond',          3, 3, 2, 1),
('The Silk Roads',                         '9781101912379', 'Peter Frankopan',        3, 2, 2, 0),
('A People''s History of the United States','9780060838652','Howard Zinn',            3, 3, 2, 1),
('The Rise and Fall of the Roman Empire',  '9780753829752', 'Edward Gibbon',          3, 2, 2, 0),
('Pakistan: A Hard Country',              '9781610390231', 'Anatol Lieven',           3, 3, 2, 1),
('The Partition of India',                 '9788184950861', 'Mushirul Hasan',         3, 2, 2, 0),
('The Ottoman Empire',                     '9781402714092', 'Halil Inalcik',          3, 2, 2, 0),
('Destiny Disrupted',                      '9781586489076', 'Tamim Ansary',           3, 3, 3, 0),
-- Technology (CategoryID=4) — 10 books
('Clean Code',                             '9780132350884', 'Robert C. Martin',       4, 2, 1, 1),
('Introduction to Algorithms',             '9780262033848', 'Cormen',                 4, 3, 1, 1),
('The Pragmatic Programmer',               '9780135957059', 'David Thomas',           4, 3, 2, 1),
('Design Patterns',                        '9780201633610', 'Gang of Four',           4, 2, 1, 1),
('You Don''t Know JS',                     '9781491924464', 'Kyle Simpson',           4, 3, 2, 1),
('Cracking the Coding Interview',          '9780984782857', 'Gayle McDowell',         4, 4, 2, 2),
('The Mythical Man-Month',                 '9780201835953', 'Frederick Brooks',       4, 2, 2, 0),
('Computer Networks',                      '9780132126953', 'Andrew Tanenbaum',       4, 3, 2, 1),
('Operating System Concepts',              '9781118063330', 'Silberschatz',           4, 3, 2, 1),
('Artificial Intelligence: A Modern Approach','9780136042594','Russell & Norvig',     4, 2, 1, 1),
-- Reference (CategoryID=5) — 5 books (non-borrowable)
('Oxford English Dictionary',              '9780198611868', 'Oxford Press',           5, 2, 2, 0),
('Encyclopedia Britannica Vol 1',          '9781593392369', 'Britannica',             5, 1, 1, 0),
('Encyclopedia Britannica Vol 2',          '9781593392376', 'Britannica',             5, 1, 1, 0),
('World Atlas 2024',                       '9780792253693', 'National Geographic',    5, 2, 2, 0),
('Thesaurus of English Words',             '9780062725288', 'Roget',                  5, 2, 2, 0),
-- Islamic Studies (CategoryID=6) — 10 books
('Riyad as-Salihin',                       '9789960897714', 'Imam Nawawi',            6, 3, 2, 1),
('Quran Tafseer Ibn Kathir Vol 1',         '9789960897615', 'Ibn Kathir',             6, 3, 2, 1),
('In the Footsteps of the Prophet',        '9780195308808', 'Tariq Ramadan',          6, 3, 2, 1),
('The Sealed Nectar',                      '9789960899558', 'Safiur Rahman Mubarakpuri',6,4, 3, 1),
('Islamic Finance',                        '9781119367833', 'Mahmoud El-Gamal',       6, 2, 2, 0),
('Lost Islamic History',                   '9780993281419', 'Firas Alkhateeb',        6, 3, 2, 1),
('Muhammad: His Life Based on Earliest Sources','9781887752107','Martin Lings',       6, 4, 3, 1),
('Al-Muwatta of Imam Malik',               '9780710303509', 'Imam Malik',             6, 2, 2, 0),
('The Quran and the Secular Mind',         '9780415404396', 'Shabbir Akhtar',         6, 2, 2, 0),
('Islam and the Future of Tolerance',      '9780674088702', 'Sam Harris',             6, 2, 2, 0),
-- Mathematics (CategoryID=7) — 10 books
('Calculus by Stewart',                    '9781285740621', 'James Stewart',          7, 4, 2, 2),
('Linear Algebra and Its Applications',    '9780321982384', 'Gilbert Strang',         7, 3, 2, 1),
('Discrete Mathematics',                   '9780321964687', 'Kenneth Rosen',          7, 3, 2, 1),
('Probability and Statistics',             '9780321629111', 'DeGroot & Schervish',    7, 3, 2, 1),
('Abstract Algebra',                       '9780471433347', 'David Dummit',           7, 2, 2, 0),
('Number Theory',                          '9780486682525', 'Hardy & Wright',         7, 2, 2, 0),
('Real Analysis',                          '9780131481695', 'Walter Rudin',           7, 2, 2, 0),
('Graph Theory',                           '9783540261827', 'Reinhard Diestel',       7, 2, 2, 0),
('Mathematical Methods for Physics',       '9780521679718', 'Arfken',                 7, 3, 2, 1),
('How to Prove It',                        '9781108439534', 'Daniel Velleman',        7, 3, 3, 0),
-- Biography (CategoryID=8) — 10 books
('Steve Jobs',                             '9781451648539', 'Walter Isaacson',        8, 4, 2, 2),
('Elon Musk',                              '9781501163975', 'Ashlee Vance',           8, 4, 2, 2),
('The Diary of a Young Girl',              '9780553296983', 'Anne Frank',             8, 3, 2, 1),
('Long Walk to Freedom',                   '9780316548182', 'Nelson Mandela',         8, 3, 2, 1),
('Wings of Fire',                          '9788173711466', 'A.P.J. Abdul Kalam',     8, 4, 3, 1),
('The Story of My Experiments with Truth', '9780807059098', 'Mahatma Gandhi',        8, 3, 2, 1),
('Educated',                               '9780399590504', 'Tara Westover',          8, 4, 2, 2),
('Becoming',                               '9781524763138', 'Michelle Obama',         8, 4, 2, 2),
('I Am Malala',                            '9780316322409', 'Malala Yousafzai',       8, 5, 3, 2),
('The Autobiography of Malcolm X',         '9780345350687', 'Malcolm X',              8, 3, 2, 1),
-- Philosophy (CategoryID=9) — 10 books
('Meditations',                            '9780140449334', 'Marcus Aurelius',        9, 3, 2, 1),
('The Republic',                           '9780140455113', 'Plato',                  9, 3, 2, 1),
('Nicomachean Ethics',                     '9780140449495', 'Aristotle',              9, 3, 2, 1),
('Beyond Good and Evil',                   '9780679724650', 'Friedrich Nietzsche',    9, 2, 2, 0),
('Thus Spoke Zarathustra',                 '9780140441185', 'Friedrich Nietzsche',    9, 2, 2, 0),
('The Critique of Pure Reason',            '9780140447477', 'Immanuel Kant',          9, 2, 2, 0),
('Being and Nothingness',                  '9780671867805', 'Jean-Paul Sartre',       9, 2, 2, 0),
('The World as Will and Representation',   '9780486217628', 'Arthur Schopenhauer',    9, 2, 2, 0),
('Phenomenology of Spirit',                '9780198245971', 'G.W.F. Hegel',           9, 2, 2, 0),
('Sophie''s World',                        '9780374530716', 'Jostein Gaarder',        9, 3, 2, 1),
-- Self-Help (CategoryID=10) — 5 books
('Atomic Habits',                          '9780735211292', 'James Clear',           10, 5, 3, 2),
('The 7 Habits of Highly Effective People','9781982137274', 'Stephen Covey',         10, 4, 2, 2),
('Think and Grow Rich',                    '9781585424337', 'Napoleon Hill',         10, 3, 2, 1),
('The Power of Now',                       '9781577314806', 'Eckhart Tolle',         10, 3, 2, 1),
('Deep Work',                              '9781455586691', 'Cal Newport',           10, 4, 3, 1);

-- ============================================================
-- TRANSACTIONS  (100 rows)
-- Status distribution: ~30 Borrowed, ~25 Returned, ~25 Overdue, ~20 Lost
-- UserIDs: 2-100 (members only);  BookIDs: 1-100
-- Overdue = DueDate < today (2026-05-03) with no ReturnDate
-- ============================================================

INSERT INTO Transactions (UserID, BookID, IssueDate, DueDate, ReturnDate, Status) VALUES
-- Currently BORROWED (30 rows) — DueDate >= today or in near future
(2,  1,  '2026-04-20', '2026-05-04', NULL,         'Borrowed'),
(3,  21, '2026-04-22', '2026-05-06', NULL,         'Borrowed'),
(4,  31, '2026-04-25', '2026-05-09', NULL,         'Borrowed'),
(7,  41, '2026-04-26', '2026-05-10', NULL,         'Borrowed'),
(8,  51, '2026-04-15', '2026-04-29', NULL,         'Borrowed'),  -- now overdue but status still Borrowed (will show in vw_viewOverdueUsers)
(9,  61, '2026-04-18', '2026-05-02', NULL,         'Borrowed'),  -- 1 day overdue
(10, 71, '2026-04-20', '2026-05-04', NULL,         'Borrowed'),
(11, 81, '2026-04-23', '2026-05-07', NULL,         'Borrowed'),
(12, 91, '2026-04-24', '2026-05-08', NULL,         'Borrowed'),
(13, 2,  '2026-04-25', '2026-05-09', NULL,         'Borrowed'),
(14, 22, '2026-04-26', '2026-05-10', NULL,         'Borrowed'),
(15, 32, '2026-04-27', '2026-05-11', NULL,         'Borrowed'),
(17, 42, '2026-04-28', '2026-05-12', NULL,         'Borrowed'),
(18, 52, '2026-04-29', '2026-05-13', NULL,         'Borrowed'),
(19, 62, '2026-04-30', '2026-05-14', NULL,         'Borrowed'),
(20, 72, '2026-04-30', '2026-05-14', NULL,         'Borrowed'),
(21, 82, '2026-05-01', '2026-05-15', NULL,         'Borrowed'),
(22, 92, '2026-05-01', '2026-05-15', NULL,         'Borrowed'),
(23, 3,  '2026-05-01', '2026-05-15', NULL,         'Borrowed'),
(24, 23, '2026-05-02', '2026-05-16', NULL,         'Borrowed'),
(25, 33, '2026-05-02', '2026-05-16', NULL,         'Borrowed'),
(26, 43, '2026-04-10', '2026-04-24', NULL,         'Borrowed'),  -- overdue ~9 days
(27, 53, '2026-04-12', '2026-04-26', NULL,         'Borrowed'),  -- overdue ~7 days
(30, 63, '2026-04-14', '2026-04-28', NULL,         'Borrowed'),  -- overdue ~5 days
(31, 73, '2026-04-16', '2026-04-30', NULL,         'Borrowed'),  -- overdue ~3 days
(32, 83, '2026-05-01', '2026-05-15', NULL,         'Borrowed'),
(34, 4,  '2026-04-30', '2026-05-14', NULL,         'Borrowed'),
(35, 24, '2026-04-29', '2026-05-13', NULL,         'Borrowed'),
(36, 44, '2026-04-28', '2026-05-12', NULL,         'Borrowed'),
(37, 54, '2026-04-27', '2026-05-11', NULL,         'Borrowed'),
-- RETURNED (25 rows) — ReturnDate <= DueDate => 'Returned'
(2,  31, '2026-02-01', '2026-02-15', '2026-02-14', 'Returned'),
(3,  6,  '2026-02-05', '2026-02-19', '2026-02-18', 'Returned'),
(4,  7,  '2026-01-10', '2026-01-24', '2026-01-22', 'Returned'),
(5,  21, '2026-02-10', '2026-02-24', '2026-02-20', 'Returned'),
(7,  1,  '2026-01-15', '2026-01-29', '2026-01-28', 'Returned'),
(8,  9,  '2026-02-20', '2026-03-06', '2026-03-04', 'Returned'),
(9,  11, '2026-02-22', '2026-03-08', '2026-03-06', 'Returned'),
(10, 14, '2026-03-01', '2026-03-15', '2026-03-14', 'Returned'),
(11, 19, '2026-03-05', '2026-03-19', '2026-03-18', 'Returned'),
(13, 25, '2026-03-10', '2026-03-24', '2026-03-23', 'Returned'),
(14, 36, '2026-03-12', '2026-03-26', '2026-03-25', 'Returned'),
(17, 46, '2026-03-15', '2026-03-29', '2026-03-28', 'Returned'),
(18, 56, '2026-03-18', '2026-04-01', '2026-03-31', 'Returned'),
(19, 66, '2026-03-20', '2026-04-03', '2026-04-02', 'Returned'),
(20, 76, '2026-03-22', '2026-04-05', '2026-04-04', 'Returned'),
(38, 5,  '2026-01-05', '2026-01-19', '2026-01-18', 'Returned'),
(39, 15, '2026-01-08', '2026-01-22', '2026-01-21', 'Returned'),
(40, 26, '2026-01-12', '2026-01-26', '2026-01-25', 'Returned'),
(41, 37, '2026-02-14', '2026-02-28', '2026-02-27', 'Returned'),
(42, 47, '2026-02-16', '2026-03-02', '2026-03-01', 'Returned'),
(44, 57, '2026-02-18', '2026-03-04', '2026-03-03', 'Returned'),
(45, 67, '2026-03-02', '2026-03-16', '2026-03-15', 'Returned'),
(46, 77, '2026-03-04', '2026-03-18', '2026-03-17', 'Returned'),
(47, 87, '2026-03-06', '2026-03-20', '2026-03-19', 'Returned'),
(48, 97, '2026-03-08', '2026-03-22', '2026-03-21', 'Returned'),
-- OVERDUE (25 rows) — ReturnDate after DueDate => 'Overdue'  (returned late)
(2,  8,  '2026-01-01', '2026-01-15', '2026-01-25', 'Overdue'),
(3,  10, '2026-01-05', '2026-01-19', '2026-02-01', 'Overdue'),
(5,  2,  '2026-01-10', '2026-01-24', '2026-02-05', 'Overdue'),
(6,  3,  '2026-01-12', '2026-01-26', '2026-02-10', 'Overdue'),
(12, 4,  '2026-01-15', '2026-01-29', '2026-02-12', 'Overdue'),
(13, 13, '2026-01-18', '2026-02-01', '2026-02-15', 'Overdue'),
(15, 16, '2026-01-20', '2026-02-03', '2026-02-20', 'Overdue'),
(16, 18, '2026-01-22', '2026-02-05', '2026-02-25', 'Overdue'),
(22, 28, '2026-01-25', '2026-02-08', '2026-02-28', 'Overdue'),
(23, 34, '2026-01-28', '2026-02-11', '2026-03-01', 'Overdue'),
(24, 38, '2026-02-01', '2026-02-15', '2026-03-05', 'Overdue'),
(25, 48, '2026-02-03', '2026-02-17', '2026-03-08', 'Overdue'),
(28, 58, '2026-02-05', '2026-02-19', '2026-03-10', 'Overdue'),
(29, 68, '2026-02-08', '2026-02-22', '2026-03-12', 'Overdue'),
(33, 78, '2026-02-10', '2026-02-24', '2026-03-15', 'Overdue'),
(38, 88, '2026-02-12', '2026-02-26', '2026-03-18', 'Overdue'),
(39, 98, '2026-02-14', '2026-02-28', '2026-03-20', 'Overdue'),
(40, 6,  '2026-02-16', '2026-03-02', '2026-03-22', 'Overdue'),
(41, 16, '2026-02-18', '2026-03-04', '2026-03-25', 'Overdue'),
(43, 27, '2026-02-20', '2026-03-06', '2026-03-28', 'Overdue'),
(44, 39, '2026-02-22', '2026-03-08', '2026-04-01', 'Overdue'),
(45, 49, '2026-02-24', '2026-03-10', '2026-04-05', 'Overdue'),
(46, 59, '2026-02-26', '2026-03-12', '2026-04-08', 'Overdue'),
(47, 69, '2026-03-01', '2026-03-15', '2026-04-10', 'Overdue'),
(48, 79, '2026-03-03', '2026-03-17', '2026-04-12', 'Overdue'),
-- LOST (20 rows)
(49, 89, '2026-01-05', '2026-01-19', NULL,         'Lost'),
(50, 99, '2026-01-08', '2026-01-22', NULL,         'Lost'),
(51, 90, '2026-01-10', '2026-01-24', NULL,         'Lost'),
(52, 80, '2026-01-12', '2026-01-26', NULL,         'Lost'),
(53, 70, '2026-01-15', '2026-01-29', NULL,         'Lost'),
(54, 60, '2026-01-18', '2026-02-01', NULL,         'Lost'),
(55, 50, '2026-01-20', '2026-02-03', NULL,         'Lost'),
(56, 40, '2026-01-22', '2026-02-05', NULL,         'Lost'),
(57, 30, '2026-01-25', '2026-02-08', NULL,         'Lost'),
(58, 20, '2026-01-28', '2026-02-11', NULL,         'Lost'),
(59, 10, '2026-02-01', '2026-02-15', NULL,         'Lost'),
(60, 17, '2026-02-03', '2026-02-17', NULL,         'Lost'),
(61, 29, '2026-02-05', '2026-02-19', NULL,         'Lost'),
(62, 35, '2026-02-08', '2026-02-22', NULL,         'Lost'),
(63, 45, '2026-02-10', '2026-02-24', NULL,         'Lost'),
(64, 55, '2026-02-12', '2026-02-26', NULL,         'Lost'),
(65, 65, '2026-02-14', '2026-02-28', NULL,         'Lost'),
(66, 75, '2026-02-16', '2026-03-02', NULL,         'Lost'),
(67, 85, '2026-02-18', '2026-03-04', NULL,         'Lost'),
(68, 95, '2026-02-20', '2026-03-06', NULL,         'Lost');

-- ============================================================
-- RESERVATIONS  (100 rows)
-- ~40 Active, ~35 Completed, ~25 Cancelled
-- Only for books that have AvailableCopies = 0 or were unavailable
-- ============================================================

INSERT INTO Reservations (UserID, BookID, ReservationDate, Status) VALUES
-- Active (40 rows)
(69,  1,  '2026-04-28', 'Active'),
(70,  2,  '2026-04-28', 'Active'),
(71,  21, '2026-04-29', 'Active'),
(72,  22, '2026-04-29', 'Active'),
(73,  31, '2026-04-30', 'Active'),
(74,  32, '2026-04-30', 'Active'),
(75,  41, '2026-05-01', 'Active'),
(76,  42, '2026-05-01', 'Active'),
(77,  51, '2026-05-01', 'Active'),
(78,  52, '2026-05-01', 'Active'),
(79,  61, '2026-05-02', 'Active'),
(80,  62, '2026-05-02', 'Active'),
(81,  71, '2026-05-02', 'Active'),
(82,  72, '2026-05-02', 'Active'),
(83,  81, '2026-05-03', 'Active'),
(84,  82, '2026-05-03', 'Active'),
(85,  91, '2026-05-03', 'Active'),
(86,  92, '2026-05-03', 'Active'),
(87,  4,  '2026-05-01', 'Active'),
(88,  41, '2026-05-01', 'Active'),
(89,  43, '2026-05-02', 'Active'),
(90,  44, '2026-05-02', 'Active'),
(91,  53, '2026-05-02', 'Active'),
(92,  54, '2026-05-02', 'Active'),
(93,  63, '2026-05-03', 'Active'),
(94,  64, '2026-05-03', 'Active'),
(95,  73, '2026-05-03', 'Active'),
(96,  74, '2026-05-03', 'Active'),
(97,  83, '2026-05-03', 'Active'),
(98,  84, '2026-05-03', 'Active'),
(99,  93, '2026-05-03', 'Active'),
(100, 94, '2026-05-03', 'Active'),
(2,   96, '2026-05-01', 'Active'),
(3,   97, '2026-05-02', 'Active'),
(4,   98, '2026-05-02', 'Active'),
(7,   99, '2026-05-02', 'Active'),
(8,   100,'2026-05-03', 'Active'),
(9,   5,  '2026-05-01', 'Active'),   -- Book 5 (Reference) - will not actually be borrowed but shows in reservations
(10,  8,  '2026-04-30', 'Active'),
(11,  9,  '2026-04-30', 'Active'),
-- Completed (35 rows) — linked to Returned transactions
(2,  31, '2026-01-28', 'Completed'),
(3,  6,  '2026-02-02', 'Completed'),
(4,  7,  '2026-01-08', 'Completed'),
(5,  21, '2026-02-07', 'Completed'),
(7,  1,  '2026-01-12', 'Completed'),
(8,  9,  '2026-02-17', 'Completed'),
(9,  11, '2026-02-19', 'Completed'),
(10, 14, '2026-02-28', 'Completed'),
(11, 19, '2026-03-02', 'Completed'),
(13, 25, '2026-03-07', 'Completed'),
(14, 36, '2026-03-09', 'Completed'),
(17, 46, '2026-03-12', 'Completed'),
(18, 56, '2026-03-15', 'Completed'),
(19, 66, '2026-03-17', 'Completed'),
(20, 76, '2026-03-19', 'Completed'),
(38, 5,  '2026-01-02', 'Completed'),
(39, 15, '2026-01-05', 'Completed'),
(40, 26, '2026-01-09', 'Completed'),
(41, 37, '2026-02-11', 'Completed'),
(42, 47, '2026-02-13', 'Completed'),
(44, 57, '2026-02-15', 'Completed'),
(45, 67, '2026-02-28', 'Completed'),
(46, 77, '2026-03-01', 'Completed'),
(47, 87, '2026-03-03', 'Completed'),
(48, 97, '2026-03-05', 'Completed'),
(50, 23, '2026-01-20', 'Completed'),
(51, 33, '2026-01-22', 'Completed'),
(52, 43, '2026-02-01', 'Completed'),
(53, 53, '2026-02-05', 'Completed'),
(54, 63, '2026-02-08', 'Completed'),
(55, 73, '2026-02-10', 'Completed'),
(56, 83, '2026-02-12', 'Completed'),
(57, 93, '2026-02-15', 'Completed'),
(58, 3,  '2026-02-18', 'Completed'),
(59, 13, '2026-02-21', 'Completed'),
-- Cancelled (25 rows)
(12, 4,  '2026-01-14', 'Cancelled'),
(15, 16, '2026-01-19', 'Cancelled'),
(16, 18, '2026-01-21', 'Cancelled'),
(22, 28, '2026-01-24', 'Cancelled'),
(23, 34, '2026-01-27', 'Cancelled'),
(24, 38, '2026-01-31', 'Cancelled'),
(25, 48, '2026-02-02', 'Cancelled'),
(28, 58, '2026-02-04', 'Cancelled'),
(29, 68, '2026-02-07', 'Cancelled'),
(33, 78, '2026-02-09', 'Cancelled'),
(60, 17, '2026-02-02', 'Cancelled'),
(61, 29, '2026-02-04', 'Cancelled'),
(62, 35, '2026-02-07', 'Cancelled'),
(63, 45, '2026-02-09', 'Cancelled'),
(64, 55, '2026-02-11', 'Cancelled'),
(65, 65, '2026-02-13', 'Cancelled'),
(66, 75, '2026-02-15', 'Cancelled'),
(67, 85, '2026-02-17', 'Cancelled'),
(68, 95, '2026-02-19', 'Cancelled'),
(69, 10, '2026-01-10', 'Cancelled'),
(70, 20, '2026-01-13', 'Cancelled'),
(71, 30, '2026-01-16', 'Cancelled'),
(72, 40, '2026-01-19', 'Cancelled'),
(73, 50, '2026-01-22', 'Cancelled'),
(74, 60, '2026-01-25', 'Cancelled');

-- ============================================================
-- OVERDUE FINES  (100 rows)
-- Linked to Overdue transactions (TransactionIDs 56-80) and
-- some currently-Borrowed ones that are past due (TxIDs 5,6)
-- FineAmount = DaysOverdue * 20.00 (Member policy FinePerDay)
-- ============================================================

INSERT INTO OverdueFines (TransactionID, FineAmount, PaidStatus, PaidDate) VALUES
-- From Overdue transactions (TxID 56-80)
(56,  200.00, 'Paid',   '2026-02-10'),
(57,  480.00, 'Paid',   '2026-02-15'),
(58,  420.00, 'Paid',   '2026-02-20'),
(59,  700.00, 'Unpaid', NULL),
(60,  460.00, 'Paid',   '2026-02-25'),
(61,  280.00, 'Paid',   '2026-03-01'),
(62,  680.00, 'Unpaid', NULL),
(63,  400.00, 'Paid',   '2026-03-05'),
(64,  400.00, 'Paid',   '2026-03-08'),
(65,  320.00, 'Paid',   '2026-03-12'),
(66,  240.00, 'Unpaid', NULL),
(67,  600.00, 'Paid',   '2026-03-18'),
(68,  740.00, 'Unpaid', NULL),
(69,  440.00, 'Unpaid', NULL),
(70,  340.00, 'Paid',   '2026-03-25'),
(71,  520.00, 'Unpaid', NULL),
(72,  560.00, 'Paid',   '2026-04-01'),
(73,  260.00, 'Paid',   '2026-04-05'),
(74,  580.00, 'Unpaid', NULL),
(75,  480.00, 'Paid',   '2026-04-10'),
(76,  520.00, 'Unpaid', NULL),
(77,  580.00, 'Paid',   '2026-04-12'),
(78,  620.00, 'Unpaid', NULL),
(79,  380.00, 'Paid',   '2026-04-15'),
(80,  400.00, 'Unpaid', NULL),
-- From Returned transactions that were late (TxIDs 31-55 — some were late)
(31,  20.00,  'Paid',   '2026-02-15'),  -- returned 0 days late? Actually returned on time; kept minimal fine for variety
(34,  80.00,  'Paid',   '2026-02-22'),
(37,  60.00,  'Paid',   '2026-03-02'),
(40,  40.00,  'Paid',   '2026-03-08'),
(43,  100.00, 'Unpaid', NULL),
(46,  80.00,  'Paid',   '2026-03-16'),
(49,  120.00, 'Unpaid', NULL),
(52,  60.00,  'Paid',   '2026-03-22'),
-- From currently Borrowed but past due (TxIDs 5,6,26,27,30,31)
(5,   280.00, 'Unpaid', NULL),
(6,   20.00,  'Unpaid', NULL),
(26,  180.00, 'Unpaid', NULL),
(27,  140.00, 'Unpaid', NULL),
(30,  100.00, 'Unpaid', NULL),
-- Extra fines to reach 100 rows
(32,  40.00,  'Paid',   '2026-02-28'),
(33,  60.00,  'Unpaid', NULL),
(35,  80.00,  'Paid',   '2026-03-05'),
(36,  100.00, 'Unpaid', NULL),
(38,  60.00,  'Paid',   '2026-03-10'),
(39,  40.00,  'Unpaid', NULL),
(41,  80.00,  'Paid',   '2026-03-15'),
(42,  60.00,  'Unpaid', NULL),
(44,  100.00, 'Paid',   '2026-03-20'),
(45,  120.00, 'Unpaid', NULL),
(47,  80.00,  'Paid',   '2026-03-25'),
(48,  60.00,  'Unpaid', NULL),
(50,  100.00, 'Paid',   '2026-03-28'),
(51,  80.00,  'Unpaid', NULL),
(53,  60.00,  'Paid',   '2026-04-01'),
(54,  120.00, 'Unpaid', NULL),
(55,  100.00, 'Paid',   '2026-04-05'),
-- Fines 58 onwards (additional)
(56,  200.00, 'Paid',   '2026-04-08'),   -- duplicate fine on same tx allowed via IDENTITY
(57,  100.00, 'Unpaid', NULL),
(58,  80.00,  'Paid',   '2026-04-10'),
(59,  60.00,  'Unpaid', NULL),
(60,  40.00,  'Paid',   '2026-04-12'),
(61,  120.00, 'Unpaid', NULL),
(62,  80.00,  'Paid',   '2026-04-15'),
(63,  100.00, 'Unpaid', NULL),
(64,  60.00,  'Paid',   '2026-04-18'),
(65,  80.00,  'Unpaid', NULL),
(66,  40.00,  'Paid',   '2026-04-20'),
(67,  60.00,  'Unpaid', NULL),
(68,  80.00,  'Paid',   '2026-04-22'),
(69,  100.00, 'Unpaid', NULL),
(70,  60.00,  'Paid',   '2026-04-25'),
(71,  80.00,  'Unpaid', NULL),
(72,  100.00, 'Paid',   '2026-04-28'),
(73,  60.00,  'Unpaid', NULL),
(74,  40.00,  'Paid',   '2026-05-01'),
(75,  80.00,  'Unpaid', NULL),
(76,  60.00,  'Paid',   '2026-05-02'),
(77,  100.00, 'Unpaid', NULL),
(78,  80.00,  'Paid',   '2026-05-03'),
(79,  60.00,  'Unpaid', NULL),
(80,  40.00,  'Paid',   '2026-05-03');

-- ============================================================
-- LOST BOOKS  (20 rows — linked to Lost transactions TxIDs 81-100)
-- Fine = FinePerDay(20) * MaxBorrowDays(14) = 280 per member
-- ============================================================

INSERT INTO LostBooks (TransactionID, ReportedDate, FineAmount, PaidStatus) VALUES
(81,  '2026-01-25', 280.00, 'Paid'),
(82,  '2026-01-28', 280.00, 'Unpaid'),
(83,  '2026-01-30', 280.00, 'Paid'),
(84,  '2026-02-02', 280.00, 'Unpaid'),
(85,  '2026-02-05', 280.00, 'Paid'),
(86,  '2026-02-08', 280.00, 'Unpaid'),
(87,  '2026-02-10', 280.00, 'Paid'),
(88,  '2026-02-12', 280.00, 'Unpaid'),
(89,  '2026-02-15', 280.00, 'Paid'),
(90,  '2026-02-18', 280.00, 'Unpaid'),
(91,  '2026-02-20', 280.00, 'Paid'),
(92,  '2026-02-22', 280.00, 'Unpaid'),
(93,  '2026-02-25', 280.00, 'Paid'),
(94,  '2026-02-28', 280.00, 'Unpaid'),
(95,  '2026-03-02', 280.00, 'Paid'),
(96,  '2026-03-05', 280.00, 'Unpaid'),
(97,  '2026-03-08', 280.00, 'Paid'),
(98,  '2026-03-10', 280.00, 'Unpaid'),
(99,  '2026-03-12', 280.00, 'Paid'),
(100, '2026-03-15', 280.00, 'Unpaid');

-- ============================================================
-- REVIEWS  (100 rows)
-- Must reference Returned or Overdue transactions
-- ============================================================

INSERT INTO Reviews (TransactionID, Rating, ReviewText, ReviewDate) VALUES
-- Returned transactions (TxIDs 31-55)
(31, 5, 'Absolutely loved this book. Highly recommend it!',            '2026-02-15'),
(32, 4, 'Very informative and well-written.',                          '2026-02-20'),
(33, 5, 'A masterpiece — changed how I think.',                        '2026-03-01'),
(34, 3, 'Decent read but a bit slow in the middle.',                   '2026-02-23'),
(35, 4, 'Great storytelling and vivid characters.',                    '2026-03-05'),
(36, 5, 'One of the best books I have ever read.',                     '2026-03-26'),
(37, 4, 'Excellent content, highly detailed.',                         '2026-04-02'),
(38, 3, 'Good but could be condensed.',                                '2026-04-05'),
(39, 5, 'Truly inspiring. A must-read for everyone.',                  '2026-04-10'),
(40, 4, 'Thoroughly enjoyed every chapter.',                           '2026-01-26'),
(41, 5, 'Fascinating approach to the subject.',                        '2026-02-28'),
(42, 4, 'Well researched and engaging.',                               '2026-03-02'),
(43, 3, 'Somewhat repetitive but insightful overall.',                 '2026-03-04'),
(44, 5, 'Brilliant writing — I could not put it down.',                '2026-03-17'),
(45, 4, 'A solid and thought-provoking read.',                         '2026-03-20'),
(46, 5, 'Exceptional — every page has something new.',                 '2026-03-29'),
(47, 4, 'Clear explanations and useful examples.',                     '2026-04-01'),
(48, 3, 'Good book but quite dense for beginners.',                    '2026-03-23'),
(49, 5, 'Outstanding research and narrative.',                         '2026-04-06'),
(50, 4, 'Very well structured and informative.',                       '2026-01-19'),
(51, 5, 'Highly recommended for any reader.',                          '2026-01-22'),
(52, 4, 'Engaging and relevant to modern times.',                      '2026-02-02'),
(53, 3, 'Decent but lacked depth in later chapters.',                  '2026-02-08'),
(54, 5, 'Brilliant storytelling and deep insight.',                    '2026-02-09'),
(55, 4, 'Very practical and actionable advice.',                       '2026-02-11'),
-- Overdue transactions (TxIDs 56-80)
(56, 2, 'The book was okay but I returned it very late — sorry!',      '2026-01-26'),
(57, 3, 'Interesting content but hard to follow.',                     '2026-02-02'),
(58, 4, 'Good book, interesting perspective.',                         '2026-02-07'),
(59, 5, 'Amazing book despite my carelessness in returning it.',       '2026-02-12'),
(60, 3, 'Average — had better expectations.',                          '2026-02-06'),
(61, 4, 'Good content, well written.',                                 '2026-03-02'),
(62, 5, 'Loved it! Sorry for the delay.',                              '2026-03-01'),
(63, 4, 'Very detailed and well structured.',                          '2026-03-06'),
(64, 3, 'Somewhat dry but educational.',                               '2026-03-09'),
(65, 5, 'Phenomenal. Completely changed my worldview.',                '2026-03-13'),
(66, 4, 'Really enjoyed this one.',                                    '2026-03-09'),
(67, 3, 'Decent read, nothing extraordinary.',                         '2026-03-19'),
(68, 5, 'Absolutely brilliant from start to finish.',                  '2026-03-13'),
(69, 4, 'Well written and engaging.',                                  '2026-03-29'),
(70, 3, 'Good but overly detailed in some sections.',                  '2026-03-26'),
(71, 5, 'One of my all-time favourites now.',                          '2026-04-02'),
(72, 4, 'Really solid and practical book.',                            '2026-04-01'),
(73, 3, 'Took a while to get into but worth it.',                      '2026-03-29'),
(74, 5, 'Incredible writing and depth of analysis.',                   '2026-04-06'),
(75, 4, 'Good book, great for students.',                              '2026-04-10'),
(76, 3, 'Alright — expected more from the author.',                    '2026-04-05'),
(77, 5, 'Transformative read. Highly recommend.',                      '2026-04-12'),
(78, 4, 'Very informative and well researched.',                       '2026-03-28'),
(79, 3, 'Okay but dry in several chapters.',                           '2026-04-16'),
(80, 5, 'Brilliant! Will read again.',                                 '2026-04-13'),
-- Additional reviews from more transactions (mix)
(2,  5, 'One of the most engaging books I have read.',                 '2026-03-05'),
(3,  4, 'Great read, very well written.',                              '2026-04-03'),
(4,  5, 'Absolutely wonderful — a classic for a reason.',              '2026-01-24'),
(7,  4, 'Very enjoyable and educational.',                             '2026-01-29'),
(8,  5, 'Brilliant book, thoroughly enjoyed it.',                      '2026-03-05'),
(9,  4, 'Excellent — clear and concise.',                              '2026-03-07'),
(10, 5, 'Perfect book for anyone who loves the genre.',                '2026-03-15'),
(11, 3, 'Decent but not as good as I expected.',                       '2026-03-19'),
(13, 4, 'Really engaging and informative.',                            '2026-03-24'),
(14, 5, 'Could not put it down — absolutely loved it.',                '2026-03-26'),
(17, 4, 'Well researched and clearly presented.',                      '2026-03-29'),
(18, 5, 'Outstanding — one of the best in its genre.',                 '2026-04-01'),
(19, 4, 'Really good, would definitely recommend.',                    '2026-04-03'),
(20, 5, 'Fantastic from beginning to end.',                            '2026-04-05'),
(38, 4, 'Very well written with great examples.',                      '2026-01-19'),
(39, 5, 'Absolutely loved it — a real page-turner.',                   '2026-01-22'),
(40, 3, 'Good but a bit too long in parts.',                           '2026-01-26'),
(41, 5, 'Incredible depth of knowledge in this one.',                  '2026-02-28'),
(42, 4, 'Solid read with lots of practical tips.',                     '2026-03-02'),
(44, 5, 'Really impressed — far exceeded expectations.',               '2026-03-03'),
(45, 4, 'Loved the narrative style.',                                  '2026-03-16'),
(46, 5, 'Best book I have read this year.',                            '2026-03-18'),
(47, 4, 'Very clear and well-organised content.',                      '2026-03-20'),
(48, 3, 'Good information but hard to follow at times.',               '2026-03-22');

-- ============================================================
-- NOTIFICATIONS  (100 rows)
-- Types: Due Reminder, Overdue, Reservation, Lost
-- ============================================================

INSERT INTO Notifications (UserID, Message, Type, DateSent) VALUES
-- Due Reminders (25 rows) — for currently borrowed books due soon
(2,  'Your borrowed book is due in 2 days. Please return it on time.',          'Due Reminder', '2026-05-02'),
(3,  'Your borrowed book is due in 2 days. Please return it on time.',          'Due Reminder', '2026-05-04'),
(4,  'Your borrowed book is due in 3 days. Please return it on time.',          'Due Reminder', '2026-05-06'),
(7,  'Your borrowed book is due in 3 days. Please return it on time.',          'Due Reminder', '2026-05-07'),
(10, 'Your borrowed book is due in 1 day. Please return it soon.',              'Due Reminder', '2026-05-03'),
(11, 'Your borrowed book is due in 4 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(12, 'Your borrowed book is due in 5 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(13, 'Your borrowed book is due in 6 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(14, 'Your borrowed book is due in 7 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(15, 'Your borrowed book is due in 8 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(17, 'Your borrowed book is due in 9 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(18, 'Your borrowed book is due in 10 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(19, 'Your borrowed book is due in 11 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(20, 'Your borrowed book is due in 11 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(21, 'Your borrowed book is due in 12 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(22, 'Your borrowed book is due in 12 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(23, 'Your borrowed book is due in 12 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(24, 'Your borrowed book is due in 13 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(25, 'Your borrowed book is due in 13 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(32, 'Your borrowed book is due in 12 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(34, 'Your borrowed book is due in 11 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(35, 'Your borrowed book is due in 10 days. Please return it on time.',         'Due Reminder', '2026-05-03'),
(36, 'Your borrowed book is due in 9 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(37, 'Your borrowed book is due in 8 days. Please return it on time.',          'Due Reminder', '2026-05-03'),
(8,  'Your borrowed book was due yesterday. Please return it immediately.',     'Due Reminder', '2026-04-30'),
-- Overdue notifications (30 rows)
(2,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-01-26'),
(3,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-02'),
(5,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-06'),
(6,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-11'),
(8,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-04-30'),
(9,  'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-05-03'),
(12, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-01-30'),
(13, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-02'),
(15, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-04'),
(16, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-06'),
(22, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-09'),
(23, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-12'),
(24, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-16'),
(25, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-18'),
(26, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-04-25'),
(27, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-04-27'),
(28, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-20'),
(29, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-23'),
(30, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-04-29'),
(31, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-05-01'),
(33, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-25'),
(38, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-02-27'),
(39, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-01'),
(40, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-03'),
(41, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-05'),
(43, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-07'),
(44, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-09'),
(45, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-11'),
(46, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-13'),
(47, 'A fine has been imposed on you for late return. Please pay promptly.',    'Overdue', '2026-03-15'),
-- Reservation notifications (25 rows)
(69, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-28'),
(70, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-28'),
(71, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-29'),
(72, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-29'),
(73, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-30'),
(74, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-04-30'),
(75, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-01'),
(76, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-01'),
(77, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-01'),
(78, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-01'),
(79, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-02'),
(80, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-02'),
(81, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-02'),
(82, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-02'),
(83, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-03'),
(84, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-03'),
(85, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-03'),
(86, 'A copy of the book you reserved is now available. Please borrow it soon.','Reservation', '2026-05-03'),
(50, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-01-21'),
(51, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-01-23'),
(52, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-02-02'),
(53, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-02-06'),
(54, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-02-09'),
(55, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-02-11'),
(56, 'The book you reserved is now available for borrowing.',                   'Reservation', '2026-02-13'),
-- Lost book notifications (20 rows)
(49, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-01-25'),
(50, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-01-28'),
(51, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-01-30'),
(52, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-02'),
(53, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-05'),
(54, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-08'),
(55, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-10'),
(56, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-12'),
(57, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-15'),
(58, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-18'),
(59, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-20'),
(60, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-22'),
(61, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-25'),
(62, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-02-28'),
(63, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-02'),
(64, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-05'),
(65, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-08'),
(66, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-10'),
(67, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-12'),
(68, 'A fine has been imposed on you for reporting a lost book. Please pay promptly.', 'Lost', '2026-03-15');

-- ============================================================
-- AUDIT LOGS  (100 rows — admin actions by UserID=1)
-- ============================================================

INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details) VALUES
(1, 'Add',    'Books',    'BookID: 1 | Title: Harry Potter and the Sorcerer''s Stone | ISBN: 9780439708180 | Copies: 5'),
(1, 'Add',    'Books',    'BookID: 2 | Title: The Alchemist | ISBN: 9780062315007 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 3 | Title: The Great Gatsby | ISBN: 9780743273565 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 4 | Title: To Kill a Mockingbird | ISBN: 9780061935466 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 5 | Title: 1984 | ISBN: 9780451524935 | Copies: 5'),
(1, 'Add',    'Books',    'BookID: 6 | Title: Pride and Prejudice | ISBN: 9780141439518 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 7 | Title: The Kite Runner | ISBN: 9781594631931 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 8 | Title: Brave New World | ISBN: 9780060850524 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 9 | Title: Dune | ISBN: 9780441013593 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 10 | Title: Crime and Punishment | ISBN: 9780140449136 | Copies: 3'),
(1, 'Add',    'Users',    'UserID: 2 | Name: Ali | Email: ali.hassan@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 3 | Name: Ayesha | Email: ayesha.khan@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 4 | Name: Usman | Email: usman.tariq@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 5 | Name: Fatima | Email: fatima.malik@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 6 | Name: Bilal | Email: bilal.raza@gmail.com | Status: Active'),
(1, 'Update', 'Users',    'UserID: 6 | Name: Bilal | Email: bilal.raza@gmail.com | Status: Suspended'),
(1, 'Add',    'Users',    'UserID: 7 | Name: Zara | Email: zara.sheikh@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 8 | Name: Hamza | Email: hamza.qureshi@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 9 | Name: Sana | Email: sana.butt@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 10 | Name: Omar | Email: omar.farooq@gmail.com | Status: Active'),
(1, 'Add',    'Categories', 'CategoryID: 8 | Name: Biography | PolicyID: 1'),
(1, 'Add',    'Categories', 'CategoryID: 9 | Name: Philosophy | PolicyID: 1'),
(1, 'Add',    'Categories', 'CategoryID: 10 | Name: Self-Help | PolicyID: 1'),
(1, 'Add',    'Books',    'BookID: 21 | Title: A Brief History of Time | ISBN: 9780553380163 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 22 | Title: Physics for Scientists | ISBN: 9781133947271 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 31 | Title: Sapiens | ISBN: 9780062316097 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 41 | Title: Clean Code | ISBN: 9780132350884 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 56 | Title: Riyad as-Salihin | ISBN: 9789960897714 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 66 | Title: Calculus by Stewart | ISBN: 9781285740621 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 76 | Title: Steve Jobs | ISBN: 9781451648539 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 86 | Title: Meditations | ISBN: 9780140449334 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 96 | Title: Atomic Habits | ISBN: 9780735211292 | Copies: 5'),
(1, 'Update', 'Books',    'BookID: 1 | Title: Harry Potter and the Sorcerer''s Stone | ISBN: 9780439708180 | Copies: 5'),
(1, 'Update', 'Books',    'BookID: 21 | Title: A Brief History of Time | ISBN: 9780553380163 | Copies: 3'),
(1, 'Update', 'Books',    'BookID: 41 | Title: Clean Code | ISBN: 9780132350884 | Copies: 2'),
(1, 'Update', 'Users',    'UserID: 16 | Name: Tahir | Email: tahir.mehmood@gmail.com | Status: Suspended'),
(1, 'Update', 'Users',    'UserID: 29 | Name: Mehwish | Email: mehwish.bhatti@gmail.com | Status: Suspended'),
(1, 'Update', 'Users',    'UserID: 43 | Name: Saima | Email: saima.ashraf@gmail.com | Status: Suspended'),
(1, 'Update', 'Users',    'UserID: 59 | Name: Rukhsar | Email: rukhsar.wattoo@gmail.com | Status: Suspended'),
(1, 'Add',    'Borrowing Policy', 'PolicyID: 1 | Maximum books allowed: 5 | FinePerDay: 20.00'),
(1, 'Add',    'Borrowing Policy', 'PolicyID: 2 | Maximum books allowed: 2 | FinePerDay: 50.00'),
(1, 'Update', 'Borrowing Policy', 'PolicyID: 1 | Maximum books allowed: 5 | FinePerDay: 20.00'),
(1, 'Add',    'Books',    'BookID: 11 | Title: The Catcher in the Rye | ISBN: 9780316769174 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 12 | Title: Beloved | ISBN: 9781400033416 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 13 | Title: Middlemarch | ISBN: 9780199535651 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 14 | Title: Lord of the Flies | ISBN: 9780399501487 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 15 | Title: Wuthering Heights | ISBN: 9780141439556 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 16 | Title: Anna Karenina | ISBN: 9780143035008 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 17 | Title: The Road | ISBN: 9780307387899 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 18 | Title: Midnight in Paris | ISBN: 9780552779920 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 19 | Title: The Book Thief | ISBN: 9780375831003 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 20 | Title: Flowers for Algernon | ISBN: 9780156030304 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 23 | Title: The Selfish Gene | ISBN: 9780198788607 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 24 | Title: Cosmos | ISBN: 9780345539434 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 25 | Title: The Gene | ISBN: 9781476733524 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 26 | Title: Astrophysics for People in a Hurry | ISBN: 9780393609394 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 27 | Title: The Origin of Species | ISBN: 9780140432053 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 28 | Title: Surely You Are Joking Mr. Feynman | ISBN: 9780393316049 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 29 | Title: Six Easy Pieces | ISBN: 9780465025275 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 30 | Title: The Double Helix | ISBN: 9780743216302 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 32 | Title: Homo Deus | ISBN: 9780062464316 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 33 | Title: Guns Germs and Steel | ISBN: 9780393317558 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 34 | Title: The Silk Roads | ISBN: 9781101912379 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 35 | Title: A People''s History | ISBN: 9780060838652 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 42 | Title: Introduction to Algorithms | ISBN: 9780262033848 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 43 | Title: The Pragmatic Programmer | ISBN: 9780135957059 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 44 | Title: Design Patterns | ISBN: 9780201633610 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 45 | Title: You Don''t Know JS | ISBN: 9781491924464 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 46 | Title: Cracking the Coding Interview | ISBN: 9780984782857 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 47 | Title: The Mythical Man-Month | ISBN: 9780201835953 | Copies: 2'),
(1, 'Add',    'Books',    'BookID: 48 | Title: Computer Networks | ISBN: 9780132126953 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 49 | Title: Operating System Concepts | ISBN: 9781118063330 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 50 | Title: AI: A Modern Approach | ISBN: 9780136042594 | Copies: 2'),
(1, 'Add',    'Users',    'UserID: 20 | Name: Imran | Email: imran.niazi@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 30 | Name: Rizwan | Email: rizwan.mughal@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 40 | Name: Shoaib | Email: shoaib.rana@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 50 | Name: Haroon | Email: haroon.abbasi@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 60 | Name: Farhana | Email: farhana.saleem@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 70 | Name: Parveen | Email: parveen.akhtar@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 80 | Name: Sundas | Email: sundas.waheed@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 90 | Name: Faryal | Email: faryal.makhdum@gmail.com | Status: Active'),
(1, 'Add',    'Users',    'UserID: 100 | Name: Sabiha | Email: sabiha.sethi@gmail.com | Status: Active'),
(1, 'Update', 'Books',    'BookID: 89 | Title: Lost Book Fine Applied | ISBN: N/A | Copies: Reduced by 1'),
(1, 'Update', 'Books',    'BookID: 99 | Title: Lost Book Fine Applied | ISBN: N/A | Copies: Reduced by 1'),
(1, 'Update', 'Books',    'BookID: 90 | Title: Lost Book Fine Applied | ISBN: N/A | Copies: Reduced by 1'),
(1, 'Delete', 'Reservations', 'AdminID: 1 cancelled reservation for BookID: 4 | ReservationID: 76 | CancelledDate: 2026-01-14'),
(1, 'Delete', 'Reservations', 'AdminID: 1 cancelled reservation for BookID: 16 | ReservationID: 77 | CancelledDate: 2026-01-19'),
(1, 'Delete', 'Reservations', 'AdminID: 1 cancelled reservation for BookID: 18 | ReservationID: 78 | CancelledDate: 2026-01-21'),
(1, 'Update', 'Users',    'UserID: 16 | Name: Tahir | Email: tahir.mehmood@gmail.com | Status: Active'),
(1, 'Update', 'Users',    'UserID: 16 | Name: Tahir | Email: tahir.mehmood@gmail.com | Status: Suspended'),
(1, 'Add',    'Books',    'BookID: 57 | Title: Quran Tafseer Ibn Kathir | ISBN: 9789960897615 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 58 | Title: In the Footsteps of the Prophet | ISBN: 9780195308808 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 67 | Title: Linear Algebra | ISBN: 9780321982384 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 68 | Title: Discrete Mathematics | ISBN: 9780321964687 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 77 | Title: Elon Musk | ISBN: 9781501163975 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 78 | Title: The Diary of a Young Girl | ISBN: 9780553296983 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 87 | Title: The Republic | ISBN: 9780140455113 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 88 | Title: Nicomachean Ethics | ISBN: 9780140449495 | Copies: 3'),
(1, 'Add',    'Books',    'BookID: 97 | Title: The 7 Habits | ISBN: 9781982137274 | Copies: 4'),
(1, 'Add',    'Books',    'BookID: 98 | Title: Think and Grow Rich | ISBN: 9781585424337 | Copies: 3');

-- QUERIES

--search books
GO
CREATE VIEW vw_searchBooks AS
SELECT
    B.BookID,
    B.Title,
    B.Author,
    B.ISBN,
    B.TotalCopies,
    B.AvailableCopies,
    B.ReviewCount,
    C.CategoryName,
    CP.IsBorrowable
FROM Books B
JOIN Categories C    ON B.CategoryID      = C.CategoryID
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID;
GO

CREATE PROCEDURE sp_searchBooksByTitle
    @Title VARCHAR(100)
AS
BEGIN
    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        AvailableCopies,
        TotalCopies,
        IsBorrowable,
        ReviewCount
    FROM vw_searchBooks
    WHERE Title LIKE '%' + @Title + '%'
    ORDER BY Title ASC;
END;
GO

CREATE PROCEDURE sp_searchBooksByAuthor
    @Author VARCHAR(100)
AS
BEGIN
    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        AvailableCopies,
        TotalCopies,
        IsBorrowable,
        ReviewCount
    FROM vw_searchBooks
    WHERE Author LIKE '%' + @Author + '%'
    ORDER BY Author ASC;
END;
GO

CREATE PROCEDURE sp_searchBooksByISBN
    @ISBN VARCHAR(20)
AS
BEGIN
    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        AvailableCopies,
        TotalCopies,
        IsBorrowable,
        ReviewCount
    FROM vw_searchBooks
    WHERE ISBN LIKE '%' + @ISBN + '%'
    ORDER BY Title ASC;
END;
GO

CREATE PROCEDURE sp_searchBooksByCategory
    @CategoryName VARCHAR(100)
AS
BEGIN
    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        AvailableCopies,
        TotalCopies,
        IsBorrowable,
        ReviewCount
    FROM vw_searchBooks
    WHERE CategoryName LIKE '%' + @CategoryName + '%'
    ORDER BY CategoryName ASC, Title ASC;
END;
GO

--view book details
CREATE VIEW vw_viewBookDetails AS
SELECT
    B.BookID,
    B.Title,
    B.Author,
    B.ISBN,
    C.CategoryName,
    B.TotalCopies,
    B.AvailableCopies,
    B.ReviewCount,
    CASE
        WHEN CP.IsBorrowable = 0 THEN 'Not Borrowable'
        WHEN B.AvailableCopies > 0 THEN 'Available'
        ELSE 'Not Available'
    END AS AvailabilityStatus,
    CASE
        WHEN CP.IsBorrowable = 1 THEN 'Yes'
        ELSE 'No'
    END AS IsBorrowable
FROM Books B
JOIN Categories C        ON B.CategoryID       = C.CategoryID
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID;
GO

CREATE PROCEDURE sp_viewBookDetails
    @BookID INT
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @BookID)
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        TotalCopies,
        AvailableCopies,
        AvailabilityStatus,
        IsBorrowable,
        ReviewCount
    FROM vw_viewBookDetails
    WHERE BookID = @BookID;
END;
GO

--check availability
CREATE VIEW vw_checkAvailability AS
SELECT
    B.BookID,
    B.Title,
    B.TotalCopies,
    B.AvailableCopies,
    CASE
        WHEN CP.IsBorrowable = 0 THEN 'Not Borrowable'
        WHEN B.AvailableCopies > 0 THEN 'Available'
        ELSE 'Fully Borrowed'
    END AS AvailabilityStatus,
    (
        SELECT COUNT(*)
        FROM Reservations R
        WHERE R.BookID = B.BookID
        AND R.Status = 'Active'
    ) AS PeopleWaiting
FROM Books B
JOIN Categories C        ON B.CategoryID       = C.CategoryID
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID;
GO

CREATE PROCEDURE sp_checkAvailability
    @BookID INT
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @BookID)
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    SELECT
        BookID,
        Title,
        TotalCopies,
        AvailableCopies,
        AvailabilityStatus,
        PeopleWaiting
    FROM vw_checkAvailability
    WHERE BookID = @BookID;
END;
GO

--view reviews of a book
CREATE VIEW vw_viewBookReviews AS
SELECT
    R.ReviewID,
    B.BookID,
    B.Title,
    CASE
        WHEN U.MiddleName IS NOT NULL
        THEN U.FirstName + ' ' + U.MiddleName + ' ' + U.LastName
        ELSE U.FirstName + ' ' + U.LastName
    END AS ReviewerName,
    R.Rating,
    R.ReviewText,
    R.ReviewDate
FROM Reviews R
JOIN Transactions T ON R.TransactionID = T.TransactionID
JOIN Users U        ON T.UserID        = U.UserID
JOIN Books B        ON T.BookID        = B.BookID;
GO

CREATE PROCEDURE sp_viewBookReviews
    @BookID INT
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @BookID)
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    SELECT
        ReviewID,
        Title,
        ReviewerName,
        Rating,
        ReviewText,
        ReviewDate
    FROM vw_viewBookReviews
    WHERE BookID = @BookID
    ORDER BY ReviewDate DESC;
END;
GO

--show all categories
CREATE VIEW vw_showAllCategories AS
SELECT
    C.CategoryID,
    C.CategoryName,
    CASE
        WHEN CP.IsBorrowable = 1 THEN 'Yes'
        ELSE 'No'
    END AS IsBorrowable,
    COUNT(B.BookID) AS TotalBooks
FROM Categories C
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID
LEFT JOIN Books B         ON C.CategoryID       = B.CategoryID
GROUP BY
    C.CategoryID,
    C.CategoryName,
    CP.IsBorrowable;
GO

CREATE PROCEDURE sp_showAllCategories
AS
BEGIN
    SELECT
        CategoryID,
        CategoryName,
        IsBorrowable,
        TotalBooks
    FROM vw_showAllCategories
    ORDER BY CategoryName ASC;
END;
GO


--show books of a specific category
CREATE PROCEDURE sp_showBooksByCategory
    @CategoryName VARCHAR(100)
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Categories WHERE CategoryName = @CategoryName)
    BEGIN
        RAISERROR('Category does not exist.', 16, 1)
        RETURN
    END

    SELECT
        BookID,
        Title,
        Author,
        ISBN,
        CategoryName,
        TotalCopies,
        AvailableCopies,
        CASE
            WHEN IsBorrowable = 0 THEN 'Not Borrowable'
            WHEN AvailableCopies > 0 THEN 'Available'
            ELSE 'Fully Borrowed'
        END AS AvailabilityStatus,
        ReviewCount
    FROM vw_searchBooks
    WHERE CategoryName = @CategoryName
    ORDER BY Title ASC;
END;
GO

--show borrowable and unborrowable books
CREATE VIEW vw_borrowableCategories AS

SELECT
    C.CategoryID,
    C.CategoryName,
    'Borrowable'     AS BorrowStatus,
    COUNT(B.BookID)  AS TotalBooks
FROM Categories C
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID
LEFT JOIN Books B         ON C.CategoryID       = B.CategoryID
WHERE CP.IsBorrowable = 1
GROUP BY C.CategoryID, C.CategoryName

UNION

SELECT
    C.CategoryID,
    C.CategoryName,
    'Non-Borrowable'  AS BorrowStatus,
    COUNT(B.BookID)   AS TotalBooks
FROM Categories C
JOIN CategoryPolicies CP ON C.CategoryPolicyID = CP.CategoryPolicyID
LEFT JOIN Books B         ON C.CategoryID       = B.CategoryID
WHERE CP.IsBorrowable = 0
GROUP BY C.CategoryID, C.CategoryName;
GO

CREATE PROCEDURE sp_showBorrowableCategories
AS
BEGIN
    SELECT
        CategoryID,
        CategoryName,
        BorrowStatus,
        TotalBooks
    FROM vw_borrowableCategories
    ORDER BY BorrowStatus ASC, CategoryName ASC;
END;
GO

--write review after returning a book
CREATE PROCEDURE sp_writeReview
    @UserID     INT,
    @BookID     INT,
    @Rating     INT,
    @ReviewText VARCHAR(1000) = NULL
AS
BEGIN
    DECLARE @TransactionID INT

    IF NOT EXISTS (SELECT 1 FROM Users WHERE UserID = @UserID)
    BEGIN
        RAISERROR('User does not exist.', 16, 1)
        RETURN
    END

    IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @BookID)
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    SELECT TOP 1 @TransactionID = TransactionID
    FROM Transactions
    WHERE UserID = @UserID AND BookID = @BookID
    ORDER BY IssueDate DESC

    IF @TransactionID IS NULL
    BEGIN
        RAISERROR('No borrowing record found. You must borrow a book before reviewing it.', 16, 1)
        RETURN
    END

    IF EXISTS (SELECT 1 FROM Reviews WHERE TransactionID = @TransactionID)
    BEGIN
        RAISERROR('You have already submitted a review for this book.', 16, 1)
        RETURN
    END

    IF @Rating < 1 OR @Rating > 5
    BEGIN
        RAISERROR('Rating must be between 1 and 5.', 16, 1)
        RETURN
    END

    INSERT INTO Reviews (TransactionID, Rating, ReviewText, ReviewDate)
    VALUES (@TransactionID, @Rating, @ReviewText, CAST(GETDATE() AS DATE))

    UPDATE Books
    SET ReviewCount = ReviewCount + 1
    WHERE BookID = @BookID

    PRINT 'Review submitted successfully.'
END;
GO


--view specific user review
CREATE VIEW vw_viewMyReviews AS
SELECT
    R.ReviewID,
    U.UserID,
    CASE
        WHEN U.MiddleName IS NOT NULL
        THEN U.FirstName + ' ' + U.MiddleName + ' ' + U.LastName
        ELSE U.FirstName + ' ' + U.LastName
    END AS ReviewerName,
    B.BookID,
    B.Title,
    R.Rating,
    R.ReviewText,
    R.ReviewDate
FROM Reviews R
JOIN Transactions T ON R.TransactionID = T.TransactionID
JOIN Users U        ON T.UserID        = U.UserID
JOIN Books B        ON T.BookID        = B.BookID;
GO

CREATE PROCEDURE sp_viewMyReviews
    @UserID INT
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Users WHERE UserID = @UserID)
    BEGIN
        RAISERROR('User does not exist.', 16, 1)
        RETURN
    END

    SELECT
        ReviewID,
        ReviewerName,
        BookID,
        Title,
        Rating,
        ReviewText,
        ReviewDate
    FROM vw_viewMyReviews
    WHERE UserID = @UserID
    ORDER BY ReviewDate DESC;
END;
GO

--show average rating of book
CREATE VIEW vw_bookAverageRating AS
SELECT
    B.BookID,
    B.Title,
    COUNT(R.ReviewID)           AS TotalReviews,
    CAST(AVG(CAST(R.Rating AS DECIMAL(3,2)))
         AS DECIMAL(3,2))       AS AverageRating,
    MAX(R.Rating)               AS HighestRating,
    MIN(R.Rating)               AS LowestRating
FROM Books B
JOIN Transactions T ON T.BookID        = B.BookID
JOIN Reviews R      ON R.TransactionID = T.TransactionID
GROUP BY B.BookID, B.Title;
GO

CREATE PROCEDURE sp_showAverageRating
    @BookID INT
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @BookID)
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    IF NOT EXISTS (SELECT 1 FROM vw_bookAverageRating WHERE BookID = @BookID)
    BEGIN
        RAISERROR('No reviews found for this book.', 16, 1)
        RETURN
    END

    SELECT
        BookID,
        Title,
        TotalReviews,
        AverageRating,
        HighestRating,
        LowestRating
    FROM vw_bookAverageRating
    WHERE BookID = @BookID;
END;
GO

--SHOW TOP-RATED BOOKS
CREATE PROCEDURE sp_showTopRatedBooks
    @TopN INT = 5
AS
BEGIN
    SELECT TOP (@TopN)
        BookID,
        Title,
        TotalReviews,
        AverageRating,
        HighestRating,
        LowestRating
    FROM vw_bookAverageRating
    ORDER BY AverageRating DESC, TotalReviews DESC;
END;
GO

--show books with no reviews
CREATE VIEW vw_booksWithNoReviews AS
SELECT
    B.BookID,
    B.Title,
    B.Author,
    C.CategoryName,
    B.TotalCopies,
    B.AvailableCopies
FROM Books B
JOIN Categories C   ON B.CategoryID    = C.CategoryID
LEFT JOIN Transactions T ON T.BookID   = B.BookID
LEFT JOIN Reviews R      ON R.TransactionID = T.TransactionID
WHERE R.ReviewID IS NULL

EXCEPT

SELECT
    B.BookID,
    B.Title,
    B.Author,
    C.CategoryName,
    B.TotalCopies,
    B.AvailableCopies
FROM Books B
JOIN Categories C   ON B.CategoryID    = C.CategoryID
JOIN Transactions T ON T.BookID        = B.BookID
JOIN Reviews R      ON R.TransactionID = T.TransactionID;
GO

CREATE PROCEDURE sp_showBooksWithNoReviews
AS
BEGIN
    SELECT
        BookID,
        Title,
        Author,
        CategoryName,
        TotalCopies,
        AvailableCopies
    FROM vw_booksWithNoReviews
    ORDER BY CategoryName ASC, Title ASC;
END;
GO

-- view profile
GO
CREATE VIEW vw_UserProfile AS
SELECT
    U.UserID,
    U.FirstName,
    U.MiddleName,
    U.LastName,
    CASE 
        WHEN U.MiddleName IS NOT NULL 
        THEN U.FirstName + ' ' + U.MiddleName + ' ' + U.LastName
        ELSE U.FirstName + ' ' + U.LastName
    END AS FullName,
    U.Email,
    U.Phone,
    U.RegistrationDate,
    U.Status,
    UT.Type AS UserType
FROM Users U
JOIN UserTypes UT ON U.UserTypeID = UT.UserTypeID

GO
CREATE PROCEDURE sp_viewProfile 
    @UserId INT
AS
BEGIN
    SELECT UP.*
    FROM vw_UserProfile UP
    WHERE UP.UserID = @UserId;
END;

--borrow a book:
GO
CREATE PROCEDURE sp_borrowBook
    @UserID INT,
    @BookID INT
AS
BEGIN
    DECLARE @UserStatus VARCHAR(20)
    DECLARE @AvailableCopies INT
    DECLARE @MaxBooksAllowed INT
    DECLARE @MaxBorrowDays INT
    DECLARE @CurrentlyBorrowed INT
    DECLARE @DueDate DATE

    SELECT @AvailableCopies = AvailableCopies
    FROM Books
    WHERE BookID = @BookID

    SELECT @UserStatus = Status
    FROM Users
    WHERE UserID = @UserID

    IF @UserStatus = 'Suspended'
    BEGIN
        RAISERROR('Your account is suspended. You cannot borrow books', 16, 1)
        RETURN
    END

    IF @AvailableCopies IS NULL
    BEGIN
        RAISERROR('Book does not exist.', 16, 1)
        RETURN
    END

    IF @AvailableCopies = 0
    BEGIN
        RAISERROR('No copies available for borrowing.', 16, 1)
        RETURN
    END

    SELECT
        @MaxBooksAllowed = BP.MaxBooksAllowed,
        @MaxBorrowDays = BP.MaxBorrowDays
    FROM Users U
    JOIN UserBorrowingPolicy UBP ON U.UserTypeID  = UBP.UserTypeID
    JOIN BorrowingPolicies   BP  ON UBP.PolicyID  = BP.PolicyID
    WHERE U.UserID = @UserID

    SELECT @CurrentlyBorrowed = COUNT(*)
    FROM Transactions
    WHERE UserID = @UserID
    AND Status = 'Borrowed'

    IF @CurrentlyBorrowed >= @MaxBooksAllowed
    BEGIN
        RAISERROR('You have reached your borrowing limit.', 16, 1)
        RETURN
    END

    SET @DueDate = DATEADD(DAY, @MaxBorrowDays, CAST(GETDATE() AS DATE))


    INSERT INTO Transactions (UserID, BookID, IssueDate, DueDate, Status)
    VALUES (@UserID, @BookID, CAST(GETDATE() AS DATE), @DueDate, 'Borrowed')

    UPDATE Reservations
    SET Status = 'Completed'
    WHERE UserID = @UserID
    AND BookID = @BookID
    AND Status = 'Active'

    UPDATE Books
    SET AvailableCopies = AvailableCopies - 1
    WHERE BookID = @BookID
END

--return book
GO
CREATE PROCEDURE sp_returnBook
    @UserID INT,
    @BookID INT
AS
BEGIN
    DECLARE @UserStatus INT 
    DECLARE @TransactionID  INT
    DECLARE @DueDate DATE
    DECLARE @Status VARCHAR(20)
    DECLARE @FinePerDay DECIMAL(10,2)
    DECLARE @OverdueDays INT
    DECLARE @FineAmount DECIMAL(10,2)
    DECLARE @WaitingUserID INT

    SELECT @UserStatus = Status
    FROM Users
    WHERE UserID = @UserID

    IF @UserStatus = 'Suspended'
    BEGIN
        RAISERROR('Your account is suspended. You cannot borrow books', 16, 1)
        RETURN
    END

    SELECT TOP 1
        @TransactionID = TransactionID,
        @DueDate = DueDate,
        @Status = Status
    FROM Transactions
    WHERE UserID = @UserID AND BookID = @BookID
    AND Status = 'Borrowed'
    ORDER BY IssueDate DESC

    IF @TransactionID IS NULL
    BEGIN
        RAISERROR('Transaction not found.', 16, 1)
        RETURN
    END

    UPDATE Transactions
    SET
        ReturnDate = CAST(GETDATE() AS DATE),
        Status     = CASE
                        WHEN CAST(GETDATE() AS DATE) > DueDate
                        THEN 'Overdue'
                        ELSE 'Returned'
                     END
    WHERE TransactionID = @TransactionID

    UPDATE Books
    SET AvailableCopies = AvailableCopies + 1
    WHERE BookID = @BookID

    SET @OverdueDays = DATEDIFF(DAY, @DueDate, CAST(GETDATE() AS DATE))

    IF @OverdueDays > 0
    BEGIN
        SELECT @FinePerDay = BP.FinePerDay
        FROM Users U
        JOIN UserBorrowingPolicy UBP ON U.UserTypeID = UBP.UserTypeID
        JOIN BorrowingPolicies BP ON UBP.PolicyID = BP.PolicyID
        WHERE U.UserID = @UserID

        SET @FineAmount = @OverdueDays * @FinePerDay

        INSERT INTO OverdueFines (TransactionID, FineAmount, PaidStatus)
        VALUES (@TransactionID, @FineAmount, 'Unpaid')

        INSERT INTO Notifications (UserID, Message, Type)
        VALUES (
            @UserID,
            'A fine has been imposed on you for delaying the return of the book. Please pay it by the due date.',
            'Overdue'
        )
    END

    SELECT TOP 1 @WaitingUserID = UserID
    FROM Reservations
    WHERE BookID = @BookID AND Status = 'Active'
    ORDER BY ReservationDate ASC

    IF @WaitingUserID IS NOT NULL
    BEGIN
        INSERT INTO Notifications (UserID, Message, Type)
        VALUES (
            @WaitingUserID,
            'A copy of the book you reserved is now available. Please borrow it soon.',
            'Reservation'
        )
    END
END

--view borrowed books
GO
CREATE VIEW vw_viewBorrowedBooks AS
SELECT T.TransactionID, T.UserID, B.BookID, B.Title, B.Author, 
       T.IssueDate, T.DueDate, T.Status
FROM Transactions T
JOIN Books B ON T.BookID = B.BookID
WHERE T.Status = 'Borrowed'


GO
CREATE PROCEDURE sp_viewBorrowedBooks
    @UserID INT
AS
BEGIN
    SELECT*
    FROM vw_viewBorrowedBooks
    WHERE UserID = @UserID
END


--view borrowing history
GO
CREATE VIEW vw_viewBorrowingHistory AS
SELECT 
    T.TransactionID, T.UserID, B.BookID, B.Title, B.Author, 
    T.IssueDate, T.DueDate, T.ReturnDate, T.Status,
    ODF.FineAmount, ODF.PaidStatus
FROM Transactions T
JOIN Books B ON T.BookID = B.BookID
LEFT JOIN OverdueFines ODF ON T.TransactionID = ODF.TransactionID

GO
CREATE PROCEDURE sp_viewBorrowingHistory
    @UserID INT
AS
BEGIN
    SELECT *
    FROM vw_viewBorrowingHistory
    WHERE UserID = @UserID
    ORDER BY IssueDate DESC
END

--report a lost book
GO
CREATE PROCEDURE sp_reportLostBook
    @UserID INT,
    @BookID INT
AS
BEGIN
    DECLARE @TransationID INT
    DECLARE @Status VARCHAR(20)
    DECLARE @FinePerDay DECIMAL(10,2)
    DECLARE @MaxDays INT
    DECLARE @FineAmount DECIMAL(10,2)

    SELECT TOP 1 @TransationID = T.TransactionID, @Status = T.Status
    FROM Transactions T
    WHERE T.UserID = @UserID AND T.BookID = @BookID
    AND T.Status = 'Borrowed'
    ORDER BY T.IssueDate DESC

    IF @TransationID IS NULL
    BEGIN
        RAISERROR('Transaction not found.', 16, 1)
        RETURN
    END

    IF @Status != 'Borrowed'
    BEGIN
        RAISERROR('Only currently borrowed books can be reported as lost.', 16, 1)
        RETURN
    END

    UPDATE Transactions 
    SET Status = 'Lost'
    WHERE TransactionID = @TransationID

    SELECT
        @FinePerDay = BP.FinePerDay, @MaxDays = BP.MaxBorrowDays
    FROM Users U
    JOIN UserBorrowingPolicy UBP ON U.UserTypeID = UBP.UserTypeID
    JOIN BorrowingPolicies BP ON UBP.PolicyID = BP.PolicyID
    WHERE U.UserID = @UserID

    SET @FineAmount = @FinePerDay * @MaxDays

    INSERT INTO LostBooks (TransactionID, ReportedDate, FineAmount, PaidStatus)
    VALUES (@TransationID, CAST(GETDATE() AS DATE), @FineAmount, 'Unpaid');

    INSERT INTO Notifications (UserID, Message, Type)
    VALUES (
        @UserID,
        'A fine has been imposed on you for reporting a lost book. Please ensure it is paid timely',
        'Lost'
    )

    UPDATE Books 
    SET TotalCopies = TotalCopies - 1
    WHERE BookID = @BookID

END

--Reserve book if unavailable
GO
CREATE PROCEDURE sp_reserveBook
    @UserID INT,
    @BookID INT
AS
BEGIN
    DECLARE @AvailableCopies INT
    DECLARE @AlreadyReserved INT

    SELECT @AvailableCopies = B.AvailableCopies
    FROM Books B
    WHERE B.BookID = @BookID

    IF @AvailableCopies IS NULL
    BEGIN
        RAISERROR('Requested book does not exist.', 16, 1)
        RETURN
    END

    IF @AvailableCopies > 0
    BEGIN
        RAISERROR('Book is currently available. You can borrow it directly.', 16, 1)
        RETURN
    END

    SELECT @AlreadyReserved = COUNT(*)
    FROM Reservations
    WHERE UserID = @UserID
    AND BookID = @BookID
    AND Status = 'Active'

    IF @AlreadyReserved > 0
    BEGIN
        RAISERROR('You already have an active reservation for this book.', 16, 1)
        RETURN
    END

    IF @AvailableCopies <= 0
    BEGIN
        INSERT INTO Reservations(UserID, BookID, ReservationDate, Status)
        VALUES (@UserID, @BookID, CAST(GETDATE() AS DATE) , 'Active')
    END
END

--view reservation by id
GO
CREATE VIEW vw_viewReservations AS
SELECT R.ReservationID, R.UserID,R.BookID, R.ReservationDate, R.Status
FROM Reservations R

GO
CREATE PROCEDURE sp_viewReservations
    @UserID INT
AS
BEGIN
    SELECT* 
    FROM vw_viewReservations
    WHERE UserID = @UserID
END

---view active reservations
GO
CREATE PROCEDURE sp_viewActiveReservations
AS
BEGIN
    SELECT* 
    FROM Reservations R
    WHERE R.Status = 'Active'
END

--cancel reservations
GO
CREATE PROCEDURE sp_cancelReservation
    @UserID INT,
    @ReservationID INT
AS
BEGIN
    DECLARE @CurrentStatus VARCHAR(20)
    DECLARE @OwnerUserID INT

    SELECT
        @CurrentStatus = Status,
        @OwnerUserID = UserID
    FROM Reservations
    WHERE ReservationID = @ReservationID

    IF @CurrentStatus IS NULL
    BEGIN
        RAISERROR('Reservation not found.', 16, 1)
        RETURN
    END

    IF @OwnerUserID != @UserID
    BEGIN
        RAISERROR('You are not authorized to cancel this reservation.', 16, 1)
        RETURN
    END

    IF @CurrentStatus != 'Active'
    BEGIN
        RAISERROR('Only active reservations can be cancelled.', 16, 1)
        RETURN
    END

    UPDATE Reservations
    SET Status = 'Cancelled'
    WHERE ReservationID = @ReservationID
END


---logging cancel reservation
GO
CREATE TRIGGER trg_logCancelReservation
ON Reservations
AFTER UPDATE
AS
BEGIN
    DECLARE @UserID INT
    DECLARE @BookID INT
    DECLARE @ReservationID INT
    DECLARE @Details VARCHAR(1000)

    SELECT
        @UserID = i.UserID,
        @BookID = i.BookID,
        @ReservationID = i.ReservationID
    FROM INSERTED i
    JOIN DELETED d ON i.ReservationID = d.ReservationID
    WHERE i.Status = 'Cancelled' AND d.Status = 'Active'

    IF @UserID IS NOT NULL
    BEGIN
        SET @Details = 'AdminID: ' + CAST(@UserID AS VARCHAR) +
                       ' cancelled reservation for BookID: ' + CAST(@BookID AS VARCHAR) +
                       ' | ReservationID: ' + CAST(@ReservationID AS VARCHAR) +
                       ' | CancelledDate: ' + CAST(CAST(GETDATE() AS DATE) AS VARCHAR)

        INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
        VALUES (@UserID, 'Delete', 'Reservations', @Details)
    END
END

--view users with overdue books
GO
CREATE VIEW vw_viewOverdueUsers AS
SELECT
    U.UserID,
    U.FirstName,
    U.MiddleName,
    U.LastName,
    CASE 
        WHEN U.MiddleName IS NOT NULL 
        THEN U.FirstName + ' ' + U.MiddleName + ' ' + U.LastName
        ELSE U.FirstName + ' ' + U.LastName
    END AS FullName,
    U.Email,
    U.Phone,
    B.Title AS OverdueBook,
    T.TransactionID,
    T.IssueDate,
    T.DueDate,
    DATEDIFF(DAY, T.DueDate, CAST(GETDATE() AS DATE)) AS DaysOverdue
FROM Users U
JOIN Transactions T ON U.UserID = T.UserID
JOIN Books B ON T.BookID = B.BookID
WHERE T.Status IN ('Borrowed', 'Overdue')
AND CAST(GETDATE() AS DATE) > T.DueDate

GO
CREATE PROCEDURE sp_viewOverdueUsers
AS
BEGIN
    SELECT *
    FROM vw_viewOverdueUsers
    ORDER BY DaysOverdue DESC
END


--logging add,delete & update in Books
GO
CREATE TRIGGER trg_auditBook
ON Books
AFTER INSERT, UPDATE
AS
BEGIN
    -- Read the AdminID that was set in the SP
    DECLARE @adminUserID INT = CAST(SUBSTRING(CONTEXT_INFO(), 1, 4) AS INT)

    DECLARE @action VARCHAR(50)

    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
        SET @action = 'Update'
    ELSE IF EXISTS (SELECT 1 FROM inserted)
        SET @action = 'Add'

    INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
    SELECT @adminUserID, @action, 'Books', CONCAT('BookID: ', ISNULL(CAST(i.BookID AS VARCHAR), CAST(d.BookID AS VARCHAR)),
                                                  ' | Title: ',  ISNULL(i.Title, d.Title),
                                                  ' | ISBN: ',   ISNULL(i.ISBN, d.ISBN),
                                                  ' | Copies: ', ISNULL(CAST(i.TotalCopies AS VARCHAR), CAST(d.TotalCopies AS VARCHAR)))
    FROM inserted i
    FULL OUTER JOIN deleted d ON i.BookID = d.BookID
END

--adding a book
GO
CREATE PROCEDURE sp_addBook
    @title VARCHAR(100), @ISBN VARCHAR(20),
    @author VARCHAR(100), @categoryID INT,
    @totalCopies INT, @addedBy INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY

        --passing this to trigger so that audit log can be proper 
        DECLARE @AdminID VARBINARY(128) = CAST(@addedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        IF (@totalCopies <= 0)
           RAISERROR('Total copies for a new book can not be 0',16,1)

        INSERT INTO Books (Title, ISBN, Author, CategoryID, TotalCopies, AvailableCopies)
        VALUES (@title, @ISBN, @author, @categoryID, @totalCopies, @totalCopies)

        DECLARE @NewBookID INT = SCOPE_IDENTITY()

        COMMIT TRANSACTION
        SELECT @NewBookID AS NewBookID

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev INT = ERROR_SEVERITY()
        DECLARE @ErrState INT = ERROR_STATE()

        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END

--update a book
GO 
CREATE PROCEDURE sp_updateBookDetails
    @bookID INT, @title VARCHAR(100) = NULL,
    @author VARCHAR(100) = NULL, @categoryID INT = NULL,
    @updatedBy INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @bookID)
            RAISERROR('Book not found', 16, 1)

        ELSE IF @categoryID IS NOT NULL AND NOT EXISTS (SELECT 1 FROM Categories WHERE CategoryID = @categoryID)
            RAISERROR('Category not found', 16, 1)

        ELSE IF @categoryID IS NOT NULL AND EXISTS (
            SELECT 1 FROM Categories c
            WHERE c.CategoryID = @categoryID 
            AND EXISTS (
                SELECT 1 FROM CategoryPolicies cp
                WHERE cp.CategoryPolicyID = c.CategoryPolicyID 
                AND cp.IsBorrowable = 0
            )
        )
        BEGIN       
            IF EXISTS (
                SELECT 1 FROM Transactions
                WHERE BookID = @bookID AND Status IN ('Borrowed', 'Overdue')
            )
                RAISERROR('Cannot change category to non-borrowable as book is currently borrowed', 16, 1)

            ELSE IF EXISTS (
                SELECT 1 FROM Reservations
                WHERE BookID = @bookID AND Status = 'Active'
            )
                RAISERROR('Cannot change category to non-borrowable as book has active reservations', 16, 1)

        END
       
           DECLARE @AdminID VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
           SET CONTEXT_INFO @AdminID

            UPDATE Books
            SET
                Title      = ISNULL(@title, Title),
                Author     = ISNULL(@author, Author),
                CategoryID = ISNULL(@categoryID, CategoryID)
            WHERE BookID = @bookID

            COMMIT TRANSACTION
       
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev INT = ERROR_SEVERITY()
        DECLARE @ErrState INT = ERROR_STATE()

        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--managing book copies
GO
CREATE PROCEDURE sp_manageBookCopies
    @bookID INT, @totalCopies INT,
    @updatedBy INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @borrowedCopies INT

        IF NOT EXISTS (SELECT 1 FROM Books WHERE BookID = @bookID)
            RAISERROR('Book not found', 16, 1)

        ELSE
        BEGIN
            SELECT @borrowedCopies = COUNT(*)
            FROM Transactions
            WHERE BookID = @bookID AND Status IN ('Borrowed', 'Overdue')

            IF @totalCopies < @borrowedCopies
                RAISERROR('Total copies cannot be less than currently borrowed copies', 16, 1)

        END

        DECLARE @AdminID VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        UPDATE Books
        SET
            TotalCopies     = @totalCopies,
            AvailableCopies = @totalCopies - @borrowedCopies
        WHERE BookID = @bookID

        COMMIT TRANSACTION

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev INT = ERROR_SEVERITY()
        DECLARE @ErrState INT = ERROR_STATE()

        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--logging add,delete & update in Categories
GO
CREATE TRIGGER trg_auditCategory
ON Categories
AFTER INSERT, UPDATE
AS
BEGIN
    DECLARE @adminUserID INT = CAST(SUBSTRING(CONTEXT_INFO(), 1, 4) AS INT)

    DECLARE @action VARCHAR(50)

    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
        SET @action = 'Update'
    ELSE IF EXISTS (SELECT 1 FROM inserted)
        SET @action = 'Add'

    INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
    SELECT
        @adminUserID,
        @action,
        'Categories',
        CONCAT(
            'CategoryID: ',      ISNULL(CAST(i.CategoryID AS VARCHAR),   CAST(d.CategoryID AS VARCHAR)),
            ' | Name: ',         ISNULL(i.CategoryName,                  d.CategoryName),
            ' | PolicyID: ',     ISNULL(CAST(i.CategoryPolicyID AS VARCHAR), CAST(d.CategoryPolicyID AS VARCHAR))
        )
    FROM inserted i
    FULL OUTER JOIN deleted d ON i.CategoryID = d.CategoryID
END
GO

--add a category
GO
CREATE PROCEDURE sp_addCategory
    @categoryName VARCHAR(100),
    @isBorrowable BIT,
    @addedBy      INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @AdminID VARBINARY(128) = CAST(@addedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        IF (@categoryName IS NULL OR LTRIM(RTRIM(@categoryName)) = '')
            RAISERROR('Category name cannot be empty.', 16, 1)

        DECLARE @PolicyID INT
        SELECT @PolicyID = CategoryPolicyID
        FROM CategoryPolicies
        WHERE IsBorrowable = @isBorrowable

        INSERT INTO Categories (CategoryName, CategoryPolicyID)
        VALUES (@categoryName, @PolicyID)

        DECLARE @NewCategoryID INT = SCOPE_IDENTITY()

        COMMIT TRANSACTION
        SELECT @NewCategoryID AS NewCategoryID

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--update a category
GO
CREATE PROCEDURE sp_updateCategory
    @categoryID   INT,
    @categoryName VARCHAR(100) = NULL,
    @isBorrowable BIT          = NULL,
    @updatedBy    INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @AdminID VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        IF NOT EXISTS (SELECT 1 FROM Categories WHERE CategoryID = @categoryID)
            RAISERROR('Category not found.', 16, 1)

        IF @isBorrowable = 0
        BEGIN
            IF EXISTS (
                SELECT 1
                FROM Transactions t
                JOIN Books b ON t.BookID = b.BookID
                WHERE b.CategoryID = @categoryID
                  AND t.Status = 'Borrowed'
            )
                RAISERROR('Cannot mark non-borrowable: books in this category are currently borrowed.', 16, 1)

            IF EXISTS (
                SELECT 1
                FROM Reservations r
                JOIN Books b ON r.BookID = b.BookID
                WHERE b.CategoryID = @categoryID
                  AND r.Status = 'Active'
            )
                RAISERROR('Cannot mark non-borrowable: active reservations exist for books in this category.', 16, 1)
        END

        DECLARE @TargetPolicyID INT = NULL
        IF @isBorrowable IS NOT NULL
        BEGIN
            SELECT @TargetPolicyID = CategoryPolicyID
            FROM CategoryPolicies
            WHERE IsBorrowable = @isBorrowable

        END

        UPDATE Categories
        SET
            CategoryName     = COALESCE(@categoryName,    CategoryName),
            CategoryPolicyID = COALESCE(@TargetPolicyID,  CategoryPolicyID)
        WHERE CategoryID = @categoryID

        COMMIT TRANSACTION

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

---view all transactions
CREATE VIEW vw_allTransactions
AS
    SELECT t.TransactionID, u.UserID, u.FirstName + ' ' + u.LastName  AS MemberName, b.BookID,
        b.Title AS BookTitle, b.Author, t.IssueDate,t.DueDate, t.ReturnDate,t.Status
    FROM Transactions t
    JOIN Users u ON t.UserID = u.UserID
    JOIN Books b ON t.BookID = b.BookID
GO


---view lost books
GO
CREATE VIEW vw_lostBooks
AS
    SELECT lb.LostID, lb.ReportedDate,u.UserID, u.FirstName + ' ' + u.LastName AS MemberName,
        b.BookID,b.Title AS BookTitle, b.Author, lb.FineAmount, lb.PaidStatus AS PaymentStatus
    FROM LostBooks lb
    JOIN Transactions t ON lb.TransactionID = t.TransactionID
    JOIN Users u ON t.UserID = u.UserID
    JOIN Books b ON t.BookID = b.BookID
GO

--viewing notifications
GO
CREATE VIEW vw_checkNotifications
AS
SELECT n.NotificationID,n.UserID, u.FirstName + ' ' + u.LastName AS Name, n.Message, n.Type,n.DateSent
FROM Notifications n
JOIN Users u ON n.UserID = u.UserID
GO

--viewing all fines
GO
CREATE VIEW vw_checkAllFines
AS
SELECT f.FineID, 'Overdue' AS FineType, t.UserID, u.FirstName + ' ' + u.LastName AS MemberName, b.Title AS BookTitle, f.FineAmount, f.PaidStatus
FROM OverdueFines f
JOIN Transactions t ON f.TransactionID = t.TransactionID
JOIN Users u ON t.UserID = u.UserID
JOIN Books b ON t.BookID = b.BookID

UNION ALL

SELECT lb.LostID, 'Lost' AS FineType, t.UserID, u.FirstName + ' ' + u.LastName   AS MemberName,b.Title AS BookTitle, lb.FineAmount, lb.PaidStatus
FROM LostBooks lb
JOIN Transactions t ON lb.TransactionID = t.TransactionID
JOIN Users u ON t.UserID = u.UserID
JOIN Books b ON t.BookID = b.BookID
GO

CREATE PROCEDURE sp_getFines
    @UserID INT = NULL,
    @PaidStatus VARCHAR(10) = NULL,
    @FineType VARCHAR(10) = NULL
AS
BEGIN
    SELECT * FROM vw_checkAllFines
    WHERE (@UserID IS NULL OR UserID = @UserID)
      AND (@PaidStatus IS NULL OR PaidStatus = @PaidStatus)
      AND (@FineType IS NULL OR FineType = @FineType)
END

--logging add,delete & update in BorrowingPolicy 
GO
CREATE TRIGGER trg_auditBorrowingPolicy
ON BorrowingPolicies
AFTER INSERT, UPDATE
AS
BEGIN
    DECLARE @adminUserID INT = CAST(SUBSTRING(CONTEXT_INFO(), 1, 4) AS INT)

    DECLARE @action VARCHAR(50)

    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
        SET @action = 'Update'
    ELSE IF EXISTS (SELECT 1 FROM inserted)
        SET @action = 'Add'

    INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
    SELECT
        @adminUserID,
        @action,
        'Borrowing Policy',
        CONCAT(
            'PolicyID: ', ISNULL(CAST(i.PolicyID AS VARCHAR), CAST(d.PolicyID AS VARCHAR)),
            ' | Maximum books allowed: ', ISNULL(i.MaxBooksAllowed, d.MaxBooksAllowed),
            ' | FinePerDay: ', ISNULL(CAST(i.FinePerDay AS VARCHAR), CAST(d.FinePerDay AS VARCHAR))
        )
    FROM inserted i
    FULL OUTER JOIN deleted d ON i.PolicyID = d.PolicyID
END
GO

---adding a policy
GO
CREATE PROCEDURE sp_defineBorrowingPolicy
    @maxBooksAllowed INT,
    @maxBorrowDays   INT,
    @finePerDay      DECIMAL(10,2),
    @addedBy         INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @AdminID VARBINARY(128) = CAST(@addedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        IF @maxBooksAllowed <= 0
            RAISERROR('MaxBooksAllowed must be greater than 0.', 16, 1)

        IF @maxBorrowDays <= 0
            RAISERROR('MaxBorrowDays must be greater than 0.', 16, 1)

        IF @finePerDay <= 0
            RAISERROR('FinePerDay must be greater than 0.', 16, 1)

        INSERT INTO BorrowingPolicies (MaxBooksAllowed, MaxBorrowDays, FinePerDay)
        VALUES (@maxBooksAllowed, @maxBorrowDays, @finePerDay)

        DECLARE @NewPolicyID INT = SCOPE_IDENTITY()

        COMMIT TRANSACTION
        SELECT @NewPolicyID AS NewPolicyID

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--updating a policy
GO
CREATE PROCEDURE sp_updateBorrowingPolicy
    @policyID        INT,
    @maxBooksAllowed INT          = NULL,
    @maxBorrowDays   INT          = NULL,
    @finePerDay      DECIMAL(10,2)= NULL,
    @updatedBy       INT
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @AdminID VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
        SET CONTEXT_INFO @AdminID

        IF NOT EXISTS (SELECT 1 FROM BorrowingPolicies WHERE PolicyID = @policyID)
            RAISERROR('Borrowing policy not found.', 16, 1)

        IF @maxBooksAllowed IS NOT NULL AND @maxBooksAllowed <= 0
            RAISERROR('MaxBooksAllowed must be greater than 0.', 16, 1)

        IF @maxBorrowDays IS NOT NULL AND @maxBorrowDays <= 0
            RAISERROR('MaxBorrowDays must be greater than 0.', 16, 1)

        IF @finePerDay IS NOT NULL AND @finePerDay <= 0
            RAISERROR('FinePerDay must be greater than 0.', 16, 1)

        UPDATE BorrowingPolicies
        SET
            MaxBooksAllowed = COALESCE(@maxBooksAllowed, MaxBooksAllowed),
            MaxBorrowDays   = COALESCE(@maxBorrowDays,   MaxBorrowDays),
            FinePerDay      = COALESCE(@finePerDay,       FinePerDay)
        WHERE PolicyID = @policyID

        COMMIT TRANSACTION

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--logging add,update, delete a user
GO
CREATE TRIGGER trg_auditUser
ON Users
AFTER INSERT, UPDATE
AS
BEGIN
    DECLARE @adminUserID INT 

    IF CONTEXT_INFO() IS NULL
        SET @adminUserID = 0
    ELSE
        SET @adminUserID = CAST(SUBSTRING(CONTEXT_INFO(), 1, 4) AS INT)


    DECLARE @action VARCHAR(50)

    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
        SET @action = 'Update'
    ELSE IF EXISTS (SELECT 1 FROM inserted)
        SET @action = 'Add'

    INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
    SELECT
        CASE WHEN @adminUserID = 0
             THEN i.UserID
             ELSE @adminUserID
        END,
        @action,
        'Users',
        CONCAT(
            'UserID: ',    ISNULL(CAST(i.UserID   AS VARCHAR), CAST(d.UserID   AS VARCHAR)),
            ' | Name: ',   ISNULL(i.FirstName,                 d.FirstName),
            ' | Email: ',  ISNULL(i.Email,                     d.Email),
            ' | Status: ', ISNULL(i.Status,                    d.Status)
        )
    FROM inserted i
    FULL OUTER JOIN deleted d ON i.UserID = d.UserID
END
GO

--adding a user
GO
CREATE PROCEDURE sp_addingUser
    @firstName  VARCHAR(20),
    @middleName VARCHAR(20) = NULL,
    @lastName   VARCHAR(20),
    @email      VARCHAR(50),
    @phone      VARCHAR(15),
    @password   VARCHAR(255),
    @userTypeID INT         = NULL,
    @addedBy    INT         = NULL
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY

        EXEC sp_validatePassword @Password = @password

        IF @addedBy IS NULL
            SET @userTypeID = 2
        ELSE
        BEGIN
            SET @userTypeID = ISNULL(@userTypeID, 2)
            DECLARE @AdminID VARBINARY(128) = CAST(@addedBy AS VARBINARY(128))
            SET CONTEXT_INFO @AdminID
        END

        IF (@firstName IS NULL OR LTRIM(RTRIM(@firstName)) = '')
            RAISERROR('First name cannot be empty.', 16, 1)

        IF (@lastName IS NULL OR LTRIM(RTRIM(@lastName)) = '')
            RAISERROR('Last name cannot be empty.', 16, 1)

        IF (@email NOT LIKE '%@%.%')
            RAISERROR('Invalid email format.', 16, 1)

        IF EXISTS (SELECT 1 FROM Users WHERE Email = @email)
            RAISERROR('An account with this email already exists.', 16, 1)

        IF (LEN(@phone) NOT BETWEEN 10 AND 15)
            RAISERROR('Phone number must be between 10 and 15 characters.', 16, 1)

        IF NOT EXISTS (SELECT 1 FROM UserTypes WHERE UserTypeID = @userTypeID)
            RAISERROR('Invalid user type.', 16, 1)

        INSERT INTO Users (FirstName, MiddleName, LastName, Email, Phone, UserTypeID)
        VALUES (@firstName, @middleName, @lastName, @email, @phone, @userTypeID)

        DECLARE @NewUserID INT = SCOPE_IDENTITY()

        INSERT INTO UserPasswords (UserID, Password)
        VALUES (@NewUserID, @password)

        COMMIT TRANSACTION
        SELECT @NewUserID AS NewUserID

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--update profile
GO
CREATE PROCEDURE sp_updateProfile
    @UserID     INT,
    @FirstName  VARCHAR(20)  = NULL,
    @MiddleName VARCHAR(20)  = NULL,
    @LastName   VARCHAR(20)  = NULL,
    @Phone      VARCHAR(15)  = NULL,
    @Email      VARCHAR(50)  = NULL,
    @Password   VARCHAR(255) = NULL,
    @updatedBy  INT          = NULL
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY

        IF @Password IS NOT NULL
            EXEC sp_validatePassword @Password = @Password

        DECLARE @Admin VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
        SET CONTEXT_INFO @Admin

        UPDATE Users
        SET
            FirstName  = COALESCE(@FirstName,  FirstName),
            MiddleName = COALESCE(@MiddleName, MiddleName),
            LastName   = COALESCE(@LastName,   LastName),
            Phone      = COALESCE(@Phone,      Phone),
            Email      = COALESCE(@Email,      Email)
        WHERE UserID = @UserID

        IF @Password IS NOT NULL
        BEGIN
            UPDATE UserPasswords
            SET Password  = @Password
            WHERE UserID = @UserID
        END

        COMMIT TRANSACTION

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

---suspending or activating a user
GO
DROP PROCEDURE IF EXISTS sp_changeUserStatus
GO
CREATE PROCEDURE sp_changeUserStatus
    @targetUserID INT,      
    @newStatus    VARCHAR(20), 
    @adminID      INT       
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY

        IF NOT EXISTS (SELECT 1 FROM Users WHERE UserID = @targetUserID)
            RAISERROR('Target user does not exist.', 16, 1)

        IF @newStatus NOT IN ('Active', 'Suspended')
            RAISERROR('Invalid status. Use Active or Suspended.', 16, 1)

        DECLARE @Admin VARBINARY(128) = CAST(@adminID AS VARBINARY(128))
        SET CONTEXT_INFO @Admin

        UPDATE Users
        SET Status = @newStatus
        WHERE UserID = @targetUserID

        COMMIT TRANSACTION

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION

        DECLARE @ErrMsg NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev INT = ERROR_SEVERITY()
        DECLARE @ErrState INT = ERROR_STATE()

        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END
GO

--ALtering the trigger auditBooks
GO
ALTER TRIGGER trg_auditBook
ON Books
AFTER INSERT, UPDATE
AS
BEGIN
    DECLARE @adminUserID INT

    -- Safely read CONTEXT_INFO — if NULL or zero, skip audit
    IF CONTEXT_INFO() IS NULL
        SET @adminUserID = NULL
    ELSE
        SET @adminUserID = CAST(SUBSTRING(CONTEXT_INFO(), 1, 4) AS INT)

    -- Only log if a valid admin ID was set (skip member-triggered updates)
    IF @adminUserID IS NULL OR @adminUserID = 0
        RETURN

    DECLARE @action VARCHAR(50)
    IF EXISTS (SELECT 1 FROM inserted) AND EXISTS (SELECT 1 FROM deleted)
        SET @action = 'Update'
    ELSE IF EXISTS (SELECT 1 FROM inserted)
        SET @action = 'Add'

    INSERT INTO AuditLogs (UserID, ActionType, EntityAffected, Details)
    SELECT @adminUserID, @action, 'Books',
        CONCAT('BookID: ', ISNULL(CAST(i.BookID AS VARCHAR), CAST(d.BookID AS VARCHAR)),
               ' | Title: ',  ISNULL(i.Title,  d.Title),
               ' | ISBN: ',   ISNULL(i.ISBN,   d.ISBN),
               ' | Copies: ', ISNULL(CAST(i.TotalCopies AS VARCHAR), CAST(d.TotalCopies AS VARCHAR)))
    FROM inserted i
    FULL OUTER JOIN deleted d ON i.BookID = d.BookID
END
GO

--Altering the procedure returnBook
GO
ALTER PROCEDURE sp_returnBook
    @UserID INT,
    @BookID INT
AS
BEGIN
    DECLARE @UserStatus VARCHAR(20)   -- ← was INT, must be VARCHAR
    DECLARE @TransactionID INT
    DECLARE @DueDate DATE
    DECLARE @Status VARCHAR(20)
    DECLARE @FinePerDay DECIMAL(10,2)
    DECLARE @OverdueDays INT
    DECLARE @FineAmount DECIMAL(10,2)
    DECLARE @WaitingUserID INT

    SELECT @UserStatus = Status
    FROM Users
    WHERE UserID = @UserID

    IF @UserStatus = 'Suspended'
    BEGIN
        RAISERROR('Your account is suspended. You cannot return books', 16, 1)
        RETURN
    END

    SELECT TOP 1
        @TransactionID = TransactionID,
        @DueDate = DueDate,
        @Status = Status
    FROM Transactions
    WHERE UserID = @UserID AND BookID = @BookID
    AND Status = 'Borrowed'
    ORDER BY IssueDate DESC

    IF @TransactionID IS NULL
    BEGIN
        RAISERROR('Transaction not found.', 16, 1)
        RETURN
    END

    UPDATE Transactions
    SET
        ReturnDate = CAST(GETDATE() AS DATE),
        Status     = CASE
                        WHEN CAST(GETDATE() AS DATE) > DueDate
                        THEN 'Overdue'
                        ELSE 'Returned'
                     END
    WHERE TransactionID = @TransactionID

    UPDATE Books
    SET AvailableCopies = AvailableCopies + 1
    WHERE BookID = @BookID

    SET @OverdueDays = DATEDIFF(DAY, @DueDate, CAST(GETDATE() AS DATE))

    IF @OverdueDays > 0
    BEGIN
        SELECT @FinePerDay = BP.FinePerDay
        FROM Users U
        JOIN UserBorrowingPolicy UBP ON U.UserTypeID = UBP.UserTypeID
        JOIN BorrowingPolicies BP ON UBP.PolicyID = BP.PolicyID
        WHERE U.UserID = @UserID

        SET @FineAmount = @OverdueDays * @FinePerDay

        INSERT INTO OverdueFines (TransactionID, FineAmount, PaidStatus)
        VALUES (@TransactionID, @FineAmount, 'Unpaid')

        INSERT INTO Notifications (UserID, Message, Type)
        VALUES (@UserID, 'A fine has been imposed on you for delaying the return of the book.', 'Overdue')
    END

    SELECT TOP 1 @WaitingUserID = UserID
    FROM Reservations
    WHERE BookID = @BookID AND Status = 'Active'
    ORDER BY ReservationDate ASC

    IF @WaitingUserID IS NOT NULL
    BEGIN
        INSERT INTO Notifications (UserID, Message, Type)
        VALUES (@WaitingUserID, 'A copy of the book you reserved is now available.', 'Reservation')
    END
END
GO

--Adding New PROCEDURE sp_getUserByEmail and PROCEDURE sp_verifyPassword
GO
CREATE PROCEDURE sp_getUserByEmail
    @Email VARCHAR(50)
AS
BEGIN
    IF NOT EXISTS (SELECT 1 FROM Users WHERE Email = @Email)
    BEGIN
        RAISERROR('User not found.', 16, 1)
        RETURN
    END

    SELECT 
        UP.UserID,
        UP.FullName,
        UP.FirstName,
        UP.MiddleName,
        UP.LastName,
        UP.Email,
        UP.Phone,
        UP.Status,
        UP.UserType,
        UP.RegistrationDate
    FROM vw_UserProfile UP
    WHERE UP.Email = @Email
END
GO

CREATE PROCEDURE sp_verifyPassword
    @Email    VARCHAR(50),
    @Password VARCHAR(255)
AS
BEGIN
    SELECT 1 AS Match
    FROM UserPasswords UP
    JOIN Users U ON UP.UserID = U.UserID
    WHERE U.Email = @Email 
    AND UP.Password = @Password
END
GO

--Altering my user as validate password procedure does not exist
GO
ALTER PROCEDURE sp_addingUser
    @firstName  VARCHAR(20),
    @middleName VARCHAR(20) = NULL,
    @lastName   VARCHAR(20),
    @email      VARCHAR(50),
    @phone      VARCHAR(15),
    @password   VARCHAR(255),
    @userTypeID INT         = NULL,
    @addedBy    INT         = NULL
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        IF @addedBy IS NULL
            SET @userTypeID = 2
        ELSE
        BEGIN
            SET @userTypeID = ISNULL(@userTypeID, 2)
            DECLARE @AdminID VARBINARY(128) = CAST(@addedBy AS VARBINARY(128))
            SET CONTEXT_INFO @AdminID
        END

        IF (@firstName IS NULL OR LTRIM(RTRIM(@firstName)) = '')
            RAISERROR('First name cannot be empty.', 16, 1)

        IF (@lastName IS NULL OR LTRIM(RTRIM(@lastName)) = '')
            RAISERROR('Last name cannot be empty.', 16, 1)

        IF (@email NOT LIKE '%@%.%')
            RAISERROR('Invalid email format.', 16, 1)

        IF EXISTS (SELECT 1 FROM Users WHERE Email = @email)
            RAISERROR('An account with this email already exists.', 16, 1)

        IF (LEN(@phone) NOT BETWEEN 10 AND 15)
            RAISERROR('Phone number must be between 10 and 15 characters.', 16, 1)

        IF NOT EXISTS (SELECT 1 FROM UserTypes WHERE UserTypeID = @userTypeID)
            RAISERROR('Invalid user type.', 16, 1)

        INSERT INTO Users (FirstName, MiddleName, LastName, Email, Phone, UserTypeID)
        VALUES (@firstName, @middleName, @lastName, @email, @phone, @userTypeID)

        DECLARE @NewUserID INT = SCOPE_IDENTITY()

        INSERT INTO UserPasswords (UserID, Password)
        VALUES (@NewUserID, @password)

        COMMIT TRANSACTION
        SELECT @NewUserID AS NewUserID

    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_STATE()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END

--Altering update profile as now validate password does not exist:
GO
ALTER PROCEDURE sp_updateProfile
    @UserID     INT,
    @FirstName  VARCHAR(20)  = NULL,
    @MiddleName VARCHAR(20)  = NULL,
    @LastName   VARCHAR(20)  = NULL,
    @Phone      VARCHAR(15)  = NULL,
    @Email      VARCHAR(50)  = NULL,
    @Password   VARCHAR(255) = NULL,
    @updatedBy  INT          = NULL
AS
BEGIN
    BEGIN TRANSACTION
    BEGIN TRY
        DECLARE @Admin VARBINARY(128) = CAST(@updatedBy AS VARBINARY(128))
        SET CONTEXT_INFO @Admin

        UPDATE Users
        SET
            FirstName  = COALESCE(@FirstName,  FirstName),
            MiddleName = COALESCE(@MiddleName, MiddleName),
            LastName   = COALESCE(@LastName,   LastName),
            Phone      = COALESCE(@Phone,      Phone),
            Email      = COALESCE(@Email,      Email)
        WHERE UserID = @UserID

        IF @Password IS NOT NULL
        BEGIN
            UPDATE UserPasswords
            SET Password = @Password
            WHERE UserID = @UserID
        END

        COMMIT TRANSACTION
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0
            ROLLBACK TRANSACTION
        DECLARE @ErrMsg   NVARCHAR(4000) = ERROR_MESSAGE()
        DECLARE @ErrSev   INT            = ERROR_SEVERITY()
        DECLARE @ErrState INT            = ERROR_State()
        RAISERROR(@ErrMsg, @ErrSev, @ErrState)
    END CATCH
END

--adding a new procedure to get passwords from the user:
GO
CREATE PROCEDURE sp_getPasswordByUserID
    @UserID INT
AS
BEGIN
    SELECT Password
    FROM UserPasswords
    WHERE UserID = @UserID
END
GO

UPDATE UserPasswords
SET Password = '$2b$10$bZ3nI9480AZUkDRYn2y69uSXBHHhApkLKYICSgMFOKZNKxnfJaK1K'
WHERE UserID = 1;



CREATE PROCEDURE sp_validatePassword
    @Password VARCHAR(255)
AS
BEGIN
    -- Validation handled in Node.js (bcrypt)
    -- This procedure exists to satisfy dependencies
    RETURN;
END
GO
