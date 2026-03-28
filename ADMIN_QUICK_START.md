# 🎬 CinePulse Admin Dashboard - Quick Start Guide

## 🚀 Getting Started (60 Seconds)

### Step 1: Start Server
```bash
cd c:\Users\manda\OneDrive\Desktop\DB\cinepulse
npm start
```

**Expected Output:**
```
🎬 CinePulse Server running on http://localhost:5000
📁 Environment: development
✅ MySQL Database connected successfully
✅ Users table already exists
```

### Step 2: Open Admin Dashboard
```
http://localhost:5000/admin
```

### Step 3: Start Using!
Select any operation from the sidebar and follow the prompts.

---

## 📋 Complete Commands Reference

### 1️⃣ VIEW ALL RECORDS
```sql
SELECT * FROM movies;
```
**What it does:** Shows all 121 movies in a table
**Output:** Full movie database with pagination

### 2️⃣ NAVIGATE TO FIRST RECORD
```sql
SELECT * FROM movies LIMIT 1;
```
**What it does:** Jumps to the first movie (ID: 1)
**Output:** Inception movie details

### 3️⃣ NAVIGATE TO LAST RECORD
```sql
SELECT * FROM movies ORDER BY id DESC LIMIT 1;
```
**What it does:** Jumps to the last movie (ID: 121)
**Output:** Latest added movie details

### 4️⃣ GO TO SPECIFIC RECORD
```sql
SELECT * FROM movies WHERE id = {number};
```
**What it does:** Jump to any record number (1-121)
**Example:**
```sql
SELECT * FROM movies WHERE id = 50;
```
**Output:** Movie with ID 50

### 5️⃣ INSERT NEW RECORD
```sql
INSERT INTO movies 
(title, description, rating, price, certification, 
 languages, genres, now_showing, votes)
VALUES 
('Movie Title', 'Description', 8.5, 250, 'UA', 
 'English,Hindi', 'Action,Drama', 1, 1000000);
```
**What it does:** Adds a new movie to the database
**Example Output:** `Rows Affected: 1, Last Insert ID: 122`

### 6️⃣ UPDATE EXISTING RECORD
```sql
UPDATE movies 
SET title = 'New Title', 
    rating = 8.9, 
    price = 299.00
WHERE id = 50;
```
**What it does:** Modifies movie information
**Example Output:** `Rows Affected: 1`

### 7️⃣ DELETE RECORD
```sql
DELETE FROM movies WHERE id = {id};
```
**What it does:** Permanently removes a movie
**Example:**
```sql
DELETE FROM movies WHERE id = 100;
```
**⚠️ Warning:** This cannot be undone!
**Output:** `Rows Affected: 1`

### 8️⃣ SEARCH BY TITLE
```sql
SELECT * FROM movies WHERE title LIKE '%query%';
```
**What it does:** Find movies by partial title match
**Example:**
```sql
SELECT * FROM movies WHERE title LIKE '%Inception%';
```
**Output:** All movies with "Inception" in title

### 9️⃣ SEARCH BY GENRE
```sql
SELECT * FROM movies WHERE genres LIKE '%Action%';
```
**What it does:** Find movies by genre
**Output:** All action movies

### 🔟 SEARCH BY RATING
```sql
SELECT * FROM movies WHERE rating >= 8.0;
```
**What it does:** Find movies with minimum rating
**Output:** Movies rated 8.0 or higher

### 1️⃣1️⃣ COMBINED SEARCH
```sql
SELECT * FROM movies 
WHERE (title LIKE '%Inception%' OR genres LIKE '%Sci-Fi%')
AND rating >= 8.0;
```
**What it does:** Multi-criteria search
**Output:** Inception movies OR Sci-Fi movies with rating >= 8.0

---

## 📊 Sample Outputs

### Insert Output Example
```
✓ INSERT INTO movies (title, rating, price, ...)
  VALUES ('The Marvels', 7.5, 280, ...);

Status: SUCCESS ✓
Rows Affected: 1
Last Insert ID: 122
New Total Records: 122
Execution Time: 45ms
```

### Update Output Example
```
✓ UPDATE movies SET rating = 8.9 WHERE id = 1;

Status: SUCCESS ✓
Rows Affected: 1
Updated Fields: 1 (rating)
Execution Time: 32ms
```

### Delete Output Example
```
✓ DELETE FROM movies WHERE id = 100;

Status: SUCCESS ✓
Rows Affected: 1
New Total Records: 120
Warning: This record has been permanently removed
Execution Time: 28ms
```

### Search Output Example
```
✓ SELECT * FROM movies WHERE title LIKE '%Avatar%';

Status: SUCCESS ✓
Results Found: 3
Records:
1. Avatar (ID: 35, Rating: 7.8)
2. Avatar 2 (ID: 98, Rating: 7.2)
3. Avatar 3 (ID: 115, Rating: 8.1)
Execution Time: 19ms
```

---

## 🎯 Common Tasks

### Task 1: Check Total Movies
1. Click **📺 View All Records**
2. See statistics at top: **Total Movies: 121**

### Task 2: Add New Movie
1. Click **➕ Insert Record**
2. Fill form:
   - Title: "Movie Name"
   - Price: "250"
   - Status: "Now Showing" or "Coming Soon"
   - Others: Optional
3. Click **💾 Insert Record**
4. See success message with SQL output

### Task 3: Find Movies by Genre
1. Click **🔍 Search Record**
2. In "Search by Genre" field, enter: "Action"
3. Click **🔎 Search**
4. View results in table below

### Task 4: Find Movies Above 8.0 Rating
1. Click **🔍 Search Record**
2. In "Minimum Rating" field, enter: "8.0"
3. Click **🔎 Search**
4. See all movies with rating >= 8.0

### Task 5: Update Movie Price
1. Click **✏️ Update Record**
2. Enter ID: "50"
3. Enter New Price: "299"
4. Click **✅ Update Record**
5. See success message

### Task 6: Delete a Movie
1. Click **🗑️ Delete Record**
2. Enter ID: "100"
3. Enter Title: "Movie Name"
4. Click **🗑️ Delete Permanently**
5. See confirmation message

### Task 7: View Database Stats
1. Click **📊 Statistics**
2. See all metrics and table info

---

## 💡 Pro Tips

### Tip 1: Selective Updates
- Leave fields blank to keep their current values
- Only fields you fill will be updated

### Tip 2: Safe Deletion
- Must enter BOTH ID and Title for confirmation
- Prevents accidental deletions

### Tip 3: Flexible Search
- Can search by Title, Genre, Rating, or combinations
- Leave fields blank to skip that criterion

### Tip 4: CSV Input for Multiple Values
- Genres: "Action, Drama, Thriller"
- Languages: "English, Hindi, Tamil"
- Separate with commas + space

### Tip 5: Toast Notifications
- Green message = Success
- Red message = Error
- Auto-disappears after 3 seconds

### Tip 6: Live SQL
- Every operation shows the SQL command executed
- See execution details and timing
- Perfect for learning SQL!

---

## ⚡ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Tab` | Move to next form field |
| `Enter` | Submit search form |
| `F5` | Refresh page |
| `Click Input` | Focus/Select field |
| `Ctrl+A` | Select all text in field |

---

## 🎨 UI Elements Explained

### Sidebar Navigation
- **Active Item**: Highlighted in gold with left border
- **Inactive Items**: Gray text, hover to highlight

### Form Fields
- **Red Asterisk (*)**: Required field
- **Italic Text**: Help text, optional field
- **Blue Border on Focus**: Field is active

### Buttons
- **Gold Buttons**: Primary action (Insert, Update, Search)
- **Red Buttons**: Danger action (Delete)
- **Gray Buttons**: Secondary action (Reset, Clear)

### Tables
- **Gold Header**: Column names
- **Striped Rows**: Alternating background for readability
- **Hover Effect**: Rows highlight when you mouse over

### Output Panel
- **Green Text**: Success messages
- **Red Text**: Error messages  
- **Gray Text**: Neutral information
- **Monospace Font**: SQL code display

---

## 🔧 Troubleshooting

### Problem: Database not connecting
**Solution:**
1. Check MySQL is running
2. Verify connection details in `/config/dbConfig.js`
3. Restart server: `npm start`

### Problem: Form won't submit
**Solution:**
1. Check all required fields (marked with *)
2. Verify data format (e.g., numbers for price/rating)
3. Check browser console (F12) for errors

### Problem: No search results
**Solution:**
1. Check spelling and exact genre names
2. Try with partial title (e.g., "Avatar" instead of "Avatar 2")
3. Clear filters and search again

### Problem: Insert fails
**Solution:**
1. Verify Title field (required)
2. Check Price is a number
3. Try without special characters initially
4. Check MySQL error in browser console

### Problem: Delete confirmation fails
**Solution:**
1. Make sure both ID and Title are filled exactly
2. Title must match database spelling exactly
3. Check for extra spaces

---

## 📈 Advanced Queries

### Count Total Now Showing
```sql
SELECT COUNT(*) as total FROM movies WHERE now_showing = 1;
```
→ Output: 78

### Average Rating
```sql
SELECT AVG(rating) as average FROM movies;
```
→ Output: 7.2

### Most Expensive Movie
```sql
SELECT * FROM movies ORDER BY price DESC LIMIT 1;
```
→ Output: Avatar 2 (₹350)

### Movies by Status
```sql
SELECT COUNT(*) FROM movies WHERE now_showing = 1;
SELECT COUNT(*) FROM movies WHERE now_showing = 0;
```
→ Output: 78 Now Showing, 43 Coming Soon

### Top Rated Movies
```sql
SELECT * FROM movies ORDER BY rating DESC LIMIT 10;
```
→ Output: Top 10 highest rated

---

## 📝 Notes Field Reference

**For Insert/Update:**
- Title: Movie name (e.g., "Inception")
- Description: Plot summary
- Rating: 0-10 decimal (e.g., 8.8)
- Price: In rupees (e.g., 250)
- Certification: U, UA, A, or S
- Languages: Comma-separated (e.g., "English, Hindi")
- Genres: Comma-separated (e.g., "Action, Sci-Fi")
- Now Showing: 1 for Yes, 0 for No
- Votes: Number of user votes

---

## 🎯 Success Checklist

- [ ] Server running on localhost:5000
- [ ] Admin dashboard loads at /admin
- [ ] Can view all 121 movies
- [ ] Can navigate to first/last records
- [ ] Can insert new movie
- [ ] Can update existing movie
- [ ] Can delete movie with confirmation
- [ ] Can search by title
- [ ] Can search by genre
- [ ] Can search by rating
- [ ] Can see statistics
- [ ] SQL outputs visible at bottom of forms

All 12 items checked = ✅ Admin Dashboard fully operational!

---

## 🆘 Need Help?

### Quick Reference
- **View Records**: Shows all movies (121 total)
- **Search Records**: Find movies by criteria
- **Insert Query**: `INSERT INTO movies (...) VALUES (...);`
- **Update Query**: `UPDATE movies SET ... WHERE id = ...;`
- **Delete Query**: `DELETE FROM movies WHERE id = ...;`

### Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "EADDRINUSE 5000" | Port already in use | Kill node process, restart |
| "Cannot connect DB" | MySQL not running | Start MySQL service |
| "Insert failed" | Missing required field | Fill all * fields |
| "No results" | Wrong criteria | Adjust search filters |
| "Delete failed" | Title mismatch | Enter exact title |

---

## 📞 Dashboard Status

**Current Status**: ✅ **OPERATIONAL**

- Server: Running on localhost:5000
- Database: MySQL 8.0 Connected
- Movies: 121 records loaded
- API: /api/movies endpoint active
- Admin Panel: http://localhost:5000/admin

**Last Updated**: 2026-03-28

---

## What's Next?

The admin dashboard is fully functional with:
✅ View all, first, last, specific records
✅ Insert new movies with full details
✅ Update existing movie information
✅ Delete movies with double confirmation
✅ Search by title, genre, rating
✅ View database statistics
✅ Real-time SQL command display
✅ Professional UI with color-coded operations

**You're ready to manage the CinePulse database!** 🎬

Start here: `http://localhost:5000/admin`
