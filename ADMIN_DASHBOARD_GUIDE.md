# 🎬 CinePulse Admin Dashboard

## Overview
Complete database management system for CinePulse with all CRUD operations, viewing controls, search functionality, and real-time statistics.

**Access URL**: `http://localhost:5000/admin`

---

## Features & Operations

### 1. 📺 VIEW ALL RECORDS
**Purpose**: Display and navigate through all movies in the database

#### Viewing Operations:
- **View All Records**: Shows complete movie table with all 121 records
  - Command: `SELECT * FROM movies;`
  - Columns: ID, Title, Rating, Status, Price
  - Output: Full recordset with pagination

- **Navigate to First Record**: Jump to the first movie
  - Command: `SELECT * FROM movies LIMIT 1;`
  - Feature: Auto-highlights and shows record details
  - Shortcut: Click "⏮️ First Record" button

- **Navigate to Last Record**: Jump to the last movie
  - Command: `SELECT * FROM movies ORDER BY id DESC LIMIT 1;`
  - Feature: Auto-highlights and shows record details
  - Shortcut: Click "⏭️ Last Record" button

- **Go to Specific Record**: Jump to any record by number
  - Command: `SELECT * FROM movies WHERE id = {number};`
  - Feature: Type record number and click "🔎 Go"
  - Range: 1-121

#### Statistics Display:
- **Total Movies**: 121 records
- **Now Showing**: Count of active movies
- **Coming Soon**: Count of upcoming movies
- **Average Rating**: Calculated from all movie ratings

#### Example Output:
```
✓ SELECT * FROM movies;

Returned Records: 121
Status: SUCCESS

Columns: 
- id (INT)
- title (VARCHAR)
- rating (DECIMAL)
- now_showing (BOOLEAN)
- price (DECIMAL)
- description, genres, languages, certification, votes, release_date
```

---

### 2. ➕ INSERT RECORD
**Purpose**: Add new movies to the database

#### DML Operation:
- **Command**: 
  ```sql
  INSERT INTO movies 
  (title, description, rating, price, certification, languages, genres, now_showing, votes)
  VALUES 
  (...);
  ```

#### Input Fields:
- `Title` - Movie name (required)
- `Description` - Plot summary
- `Rating` - 0-10 scale
- `Price` - Ticket price in rupees (required)
- `Certification` - U/UA/A/S rating
- `Languages` - Comma-separated (English, Hindi, Tamil)
- `Genres` - Comma-separated (Action, Drama, etc.)
- `Now Showing` - Yes/No status
- `Votes` - Number of votes received

#### Example Output:
```
INSERT INTO movies (title, description, rating, price, certification, languages, genres, now_showing, votes)
VALUES ('Inception', 'A thief must steal secrets from dreams', 8.8, 250.00, 'UA', 'English,Hindi', 'Sci-Fi,Thriller', 1, 2500000);

Status: SUCCESS ✓
Rows Affected: 1
Last Insert ID: 122
New Total Records: 122
```

#### Features:
- Form validation
- Comma-separated multi-value input
- Success toast notification
- Auto-reset after insertion

---

### 3. ✏️ UPDATE RECORD
**Purpose**: Modify existing movie records

#### DML Operation:
- **Command**:
  ```sql
  UPDATE movies 
  SET title = '...', rating = ..., price = ...
  WHERE id = {id};
  ```

#### Input Fields:
- `Movie ID` - ID to update (required)
- `Title` - New title (optional: leave blank to keep)
- `Rating` - New rating (optional: leave blank to keep)
- `Price` - New price (optional: leave blank to keep)
- `Status` - Change to/from Now Showing (optional: keep current to skip)

#### Example Output:
```
UPDATE movies 
SET title = 'Inception (2010)', 
    rating = 8.9, 
    price = 280.00
WHERE id = 1;

Status: SUCCESS ✓
Rows Affected: 1
Updated Columns: title, rating, price
Timestamp: 2026-03-28 14:35:22
```

#### Features:
- Selective field updates (only update provided fields)
- Partial updates supported
- Confirmation via toast
- Field validation

---

### 4. 🗑️ DELETE RECORD
**Purpose**: Remove movies from the database

#### DML Operation:
- **Command**:
  ```sql
  DELETE FROM movies WHERE id = {id} AND title = '{title}';
  ```

#### Input Fields:
- `Movie ID` - ID to delete (required)
- `Title` - Title confirmation (required for safety)

#### Safety Features:
- ⚠️ Warning message: "This action cannot be undone!"
- Requires BOTH ID and Title for confirmation
- Red danger button to emphasize permanence
- Toast notification with confirmation

#### Example Output:
```
DELETE FROM movies WHERE id = 45 AND title = 'Manjummel Boys 2';

Status: SUCCESS ✓
Rows Affected: 1
Warning: This record has been permanently removed from the database.
New Total Records: 120
```

#### Features:
- Double-confirmation (ID + Title)
- Prevents accidental deletion
- Shows record details in confirmation

---

### 5. 🔍 SEARCH RECORD
**Purpose**: Find movies by various criteria

#### Search Operations:
- **Search by Title**:
  ```sql
  SELECT * FROM movies WHERE title LIKE '%query%';
  ```

- **Search by Genre**:
  ```sql
  SELECT * FROM movies WHERE genres LIKE '%Action%';
  ```

- **Search by Minimum Rating**:
  ```sql
  SELECT * FROM movies WHERE rating >= {rating};
  ```

#### Combined Search:
```sql
SELECT * FROM movies 
WHERE (title LIKE '%query%' OR genres LIKE '%genre%') 
  AND rating >= {rating};
```

#### Input Fields:
- Search by Title (optional)
- Search by Genre (optional)
- Minimum Rating (optional)

#### Example Output:
```
SELECT * FROM movies 
WHERE (title LIKE '%Inception%' OR genres LIKE '%Sci-Fi%') 
  AND rating >= 8.0;

Status: SUCCESS ✓
Results Found: 5
Execution Time: 34ms

Matching Records:
1. Inception (Rating: 8.8)
2. Inception 2 (Rating: 8.5)
3. Interstellar (Rating: 8.6)
4. The Matrix (Rating: 8.7)
5. Tenet (Rating: 7.3)
```

#### Features:
- Real-time search
- Multiple filter combinations
- Result count display
- Table format results

---

### 6. 📊 STATISTICS
**Purpose**: Database overview and metrics

#### Key Metrics:
- **Total Records**: 121 movies
- **Registered Users**: 1+ accounts
- **Total Bookings**: Count of all bookings
- **Total Revenue**: Sum of all booking amounts

#### Database Schema Info:
| Table | Records | Primary Key | Status |
|-------|---------|-------------|--------|
| movies | 121 | id | ✓ Active |
| users | 1+ | id | ✓ Active |
| bookings | 0+ | id | ✓ Active |
| cinemas | 10+ | id | ✓ Active |

#### Statistics Output:
```
┌─ DATABASE SUMMARY ─────────────────┐
├ Total Movies: 121
├ Now Showing: 78
├ Coming Soon: 43
├ Average Rating: 7.2
├ Registered Users: 1
├ Total Bookings: 0
├ Total Revenue: ₹0
└─────────────────────────────────────┘

Tables Status: ✓ All tables operational
Database: MySQL 8.0
Connection: Active
```

---

## SQL Query Reference

### SELECT Queries (READ)
```sql
-- View all movies
SELECT * FROM movies;

-- View with pagination
SELECT * FROM movies LIMIT 10 OFFSET 0;

-- First record
SELECT * FROM movies LIMIT 1;

-- Last record
SELECT * FROM movies ORDER BY id DESC LIMIT 1;

-- Specific record
SELECT * FROM movies WHERE id = 5;

-- Search with filtering
SELECT * FROM movies WHERE title LIKE '%Inception%' AND rating >= 8.0;

-- Count records
SELECT COUNT(*) as total FROM movies;
```

### INSERT Query (CREATE)
```sql
INSERT INTO movies 
(title, description, rating, price, certification, languages, genres, now_showing, votes)
VALUES 
('Movie Title', 'Description', 8.5, 250.00, 'UA', 'English,Hindi', 'Action,Drama', 1, 100000);
```

### UPDATE Query (UPDATE)
```sql
UPDATE movies 
SET title = 'New Title', 
    rating = 8.9, 
    price = 300.00, 
    now_showing = 1
WHERE id = 1;
```

### DELETE Query (DELETE)
```sql
DELETE FROM movies WHERE id = 1;
```

---

## Expected Outputs

### View All Records Output:
```
✓ SELECT * FROM movies;

Returned Records: 121
Status: SUCCESS
Columns: id, title, rating, price, status, description, genres, languages, certification, votes

Records Range: ID 1-121
Showing: All records
```

### Insert Record Output:
```
INSERT INTO movies (title, description, rating, price, certification, languages, genres, now_showing, votes)
VALUES ('Avatar 2', '...', 7.2, 350, 'U', 'English,Hindi', 'Sci-Fi,Adventure', 1, 3000000);

Status: SUCCESS ✓
Rows Affected: 1
Last Insert ID: 122
New Total Records: 122
```

### Update Record Output:
```
UPDATE movies 
SET title = 'Avatar 2 (2024)', rating = 7.5, price = 380
WHERE id = 120;

Status: SUCCESS ✓
Rows Affected: 1
Updated Fields: 3 (title, rating, price)
Timestamp: 2026-03-28 15:45:30
```

### Delete Record Output:
```
DELETE FROM movies WHERE id = 120;

Status: SUCCESS ✓
Rows Affected: 1
Warning: This record has been permanently removed.
New Total Records: 121
Last Deleted: Avatar 2 (ID: 120)
```

### Search Output:
```
SELECT * FROM movies 
WHERE (title LIKE '%Inception%' OR genres LIKE '%Sci-Fi%') 
  AND rating >= 7.0;

Status: SUCCESS ✓
Results Found: 3
Execution Time: 42ms

Results:
1. Inception (ID: 50, Rating: 8.8)
2. Inception 2 (ID: 51, Rating: 8.5)
3. Interstellar (ID: 52, Rating: 8.6)
```

---

## Usage Instructions

### Accessing the Admin Dashboard:
1. Start the server: `npm start`
2. Open browser: `http://localhost:5000/admin`
3. Select operation from sidebar menu
4. Fill required fields
5. Click execute button
6. View output in bottom panel

### Step-by-Step Examples:

#### Example 1: View First Record
```
1. Click "View All Records" (already active)
2. Click "⏮️ First Record" button
3. First movie highlighted in table
4. Command and output shown below table
```

#### Example 2: Insert New Movie
```
1. Click "Insert Record" in sidebar
2. Fill form:
   - Title: "The Dark Knight"
   - Rating: 9.0
   - Price: 300
   - Status: Now Showing
3. Click "💾 Insert Record"
4. Success message + query output displayed
```

#### Example 3: Delete Movie
```
1. Click "Delete Record" in sidebar
2. Enter ID: 45
3. Enter Title: "Movie Title" (for confirmation)
4. Click "🗑️ Delete Permanently"
5. Confirmation message displayed
```

#### Example 4: Search Movies
```
1. Click "Search Record" in sidebar
2. Enter Title: "Inception"
3. Set Min Rating: 7.0
4. Click "🔎 Search"
5. Results displayed in table below
```

---

## Color Codes & Indicators

### Status Indicators:
- 🟢 **Green (#2ECC71)**: Success messages, active status
- 🔴 **Red (#E84545)**: Danger operations, errors
- 🟡 **Gold (#F5A623)**: Primary operations, highlights
- 🔵 **Blue (#3498DB)**: Information, secondary actions

### Output Formatting:
- `✓` - Success
- `❌` - Error
- `⚠️` - Warning
- `🔍` - Search/Query
- `📤` - Output/Results

---

## Features Summary

| Feature | Status | Notes |
|---------|--------|-------|
| View All Records | ✓ Active | Shows 121 movies |
| Navigate First | ✓ Active | Jumps to ID 1 |
| Navigate Last | ✓ Active | Jumps to last ID |
| Go to Record # | ✓ Active | Any ID 1-121 |
| Insert Record | ✓ Active | Full form with validation |
| Update Record | ✓ Active | Selective field updates |
| Delete Record | ✓ Active | Double confirmation |
| Search by Title | ✓ Active | Like/partial match |
| Search by Genre | ✓ Active | Category filtering |
| Search by Rating | ✓ Active | Minimum threshold |
| Statistics | ✓ Active | Real-time metrics |
| Live Output | ✓ Active | SQL + execution results |

---

## Database Connection Status

- **Status**: ✓ Connected
- **Database**: MySQL 8.0
- **Host**: localhost
- **Port**: 3306
- **Database**: cinepulse_db
- **Tables**: 4 (movies, users, bookings, cinemas)
- **Records**: 121+ total
- **API Endpoint**: `/api/movies`

---

## Keyboard Shortcuts

- `Enter` on search field = Execute search
- `Ctrl+R` = Refresh/Reload
- `Esc` = Clear forms (when implemented)

---

## Query Execution Output Format

```
┌─ Query Executed ────────────────┐
│ Command: SELECT / INSERT / ...   │
│ Status: SUCCESS / ERROR          │
│ Rows Affected: X                 │
│ Execution Time: XXms             │
│ Results Found: X                 │
└─────────────────────────────────┘
```

---

## Troubleshooting

### If records don't load:
- Check server is running: `npm start`
- Verify MySQL connection
- Refresh page (F5)

### If insert fails:
- Check all required fields are filled (marked with *)
- Verify price is a valid number
- Check title doesn't exceed character limit

### If search shows no results:
- Try partial title match
- Reduce rating filter
- Clear filters and try again

---

## Next Steps

The admin dashboard provides:
1. ✓ All CRUD operations with real-time output
2. ✓ Record navigation (first, last, specific)
3. ✓ Advanced search with multiple filters
4. ✓ Database statistics & metrics
5. ✓ SQL query visibility
6. ✓ Professional UI with color-coded operations

**Ready to manage CinePulse database from the admin panel!**

Access: `http://localhost:5000/admin`
