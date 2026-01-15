<<<<<<< HEAD
# Weekly Reading List - COSC3060/61 Practice Test Solution

## Project Structure

```
materials/
├── db/
│   ├── bookModel.js      # ✅ Completed: Book and ReadingList schemas
│   ├── mongoose.js       # ✅ Completed: MongoDB connection (uses .env)
│   └── seed.js           # Provided: Seeds database with sample data
├── views/
│   ├── partials/
│   │   ├── head.ejs      # ✅ Created: Common head section
│   │   ├── header.ejs    # ✅ Created: Navigation with breadcrumb
│   │   ├── footer.ejs    # ✅ Created: Footer with emoji
│   │   ├── profile.ejs   # ✅ Created: User profile sidebar
│   │   └── bookCard.ejs  # ✅ Created: Reusable book card
│   ├── list.ejs          # ✅ Completed: Homepage with loops
│   └── book.ejs          # ✅ Completed: Book details page
├── public/
│   ├── css/
│   │   └── style.css     # ✅ Created: All styling + responsive
│   └── images/
│       ├── logo.svg      # ⚠️ Placeholder - Replace with logo.png
│       └── profile.svg   # ⚠️ Placeholder - Replace with profile.png
├── app.js                # ✅ Completed: All routes implemented
├── package.json          # ✅ Completed: Added start & seed scripts
├── .env                  # ✅ Created: Update with your MongoDB string
└── .gitignore            # ✅ Created: Ignores node_modules and .env
```

## Setup Instructions

### Step 1: Update MongoDB Connection
Edit `.env` file with your actual MongoDB Atlas connection string:
```
PORT=4000
MONGODB_CONNECTION_STRING=mongodb+srv://username:password@cluster.mongodb.net/2025b_final_YOUR_STUDENT_ID?retryWrites=true&w=majority
```

### Step 2: Add Your Images
Replace the placeholder SVG files in `public/images/` with actual PNG images:
1. `logo.png` - Your logo image (bookshelf icon, 64x64)
2. `profile.png` - Your profile photo

Then update references in:
- `views/partials/head.ejs` - Change `.svg` to `.png` for favicon
- `views/partials/header.ejs` - Change `.svg` to `.png` for logo
- `views/partials/profile.ejs` - Change `.svg` to `.png` for profile

### Step 3: Update Personal Information
Edit these files with your actual info:
- `views/partials/head.ejs` - Page title
- `views/partials/profile.ejs` - Name, student ID, email
- `views/partials/footer.ejs` - Your name

### Step 4: Install & Run
```bash
npm install
npm run seed    # Seeds the database
npm run start   # Starts server at http://localhost:4000
```

## Features Implemented

| Part | Requirement | Status |
|------|-------------|--------|
| **Part 1** | bookSchema with all fields | ✅ |
| **Part 1** | readingListSchema with name & books array | ✅ |
| **Part 1** | MongoDB connection via .env | ✅ |
| **Part 2** | EJS partials for reusability | ✅ |
| **Part 2** | Static public folder configured | ✅ |
| **Part 2** | Favicon setup | ✅ |
| **Part 2** | Footer with emoji and name | ✅ |
| **Part 2** | Accessibility (alt attributes) | ✅ |
| **Part 3** | .env file with PORT & connection string | ✅ |
| **Part 3** | .gitignore for node_modules & .env | ✅ |
| **Part 3** | npm scripts: start and seed | ✅ |
| **Part 4** | Styling matching wireframes | ✅ |
| **Part 4** | Responsive for < 992px | ✅ |
| **Part 4** | Nav links with bg color, no underline on hover | ✅ |
| **Part 5** | Loop structure for books | ✅ |
| **Part 5** | Books categorized by day | ✅ |
| **Part 5** | Random reading list on load | ✅ |
| **Part 5** | Refresh button with POST endpoint | ✅ |
| **Part 5** | Book title links to detail page | ✅ |
| **Part 5** | Back button functionality | ✅ |
| **Part 5** | Breadcrumb with current book | ✅ |
| **Part 5** | Loading state on Refresh button | ✅ |

## Important Notes

1. **Images**: The test requires `profile.png` and `logo.png` - you must add these yourself.

2. **MongoDB Whitelist**: Ensure your MongoDB Atlas cluster allows IP `0.0.0.0/0` for grading access.

3. **Testing the Refresh**: Click "Refresh" to load a different random reading list each time.

4. **Related Books**: On the book page, related books are from the same category.
=======
# learningrepo
>>>>>>> 3382893558b9b867740bc61cf34ed30880c8800c
