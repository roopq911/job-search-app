# 💼 Job Search App

A modern, feature-rich web-based job search application that allows users to search, filter, and bookmark job listings with an intuitive user interface.

## 📋 Project Description

The Job Search App is a web-based application developed using HTML, CSS, and JavaScript. It enables users to search and filter job listings dynamically. The system uses JavaScript for real-time filtering and DOM manipulation, and localStorage for saving bookmarked jobs. The application demonstrates frontend development concepts such as responsive design, data filtering, and interactive UI components.

## ✨ Features

### Core Features

#### 1️⃣ Job Search
- ✅ Real-time search by job title or company name
- ✅ Case-insensitive search
- ✅ Instant results as you type

#### 2️⃣ Advanced Filters
- ✅ **Location Filter**: Filter by city (New York, San Francisco, Remote, London, Berlin, Toronto)
- ✅ **Job Type Filter**: Full-time, Part-time, Contract, Remote
- ✅ **Sort Options**: 
  - Newest first
  - Salary: High to Low
  - Salary: Low to High
- ✅ Clear all filters button

#### 3️⃣ Job Listings Display
- ✅ Card-based layout
- ✅ Shows:
  - Job Title
  - Company Name
  - Location
  - Job Type
  - Salary Range
  - Short Description
- ✅ View Details button
- ✅ Quick Apply button
- ✅ Bookmark icon

#### 4️⃣ Job Details Modal
- ✅ Full job description
- ✅ Complete requirements list
- ✅ Salary information
- ✅ Apply button
- ✅ Smooth animations

#### 5️⃣ Bookmark Feature
- ✅ Save/unsave jobs with heart icon
- ✅ Saved jobs sidebar panel
- ✅ Persistent storage using localStorage
- ✅ Badge counter showing saved jobs count
- ✅ Quick access to bookmarked jobs

### Advanced Features

- 🌓 **Dark/Light Theme Toggle**
- 📊 **Results Counter** - Shows number of matching jobs
- ⚡ **Loading Spinner** - Professional loading animation
- 📱 **Fully Responsive Design** - Works on all devices
- 🎨 **Smooth Animations** - Card hover effects, modal transitions
- 💾 **Data Persistence** - Saves bookmarks and theme preference
- 🔍 **Combined Filtering** - Search + Location + Type filters work together

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling, Grid, Flexbox, Animations
- **JavaScript (ES6)** - DOM manipulation, Array methods, localStorage
- **Google Fonts** - Inter font family

## 📁 Project Structure

```
job-search-app/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # Search logic and interactivity
└── README.md       # Project documentation
```

## 🚀 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Browse through 12 pre-loaded job listings
3. Use search and filters to find your perfect job!

### Searching for Jobs
1. Type keywords in the search bar (e.g., "Developer", "Designer")
2. Results update instantly as you type
3. Search works on both job titles and company names

### Filtering Jobs
1. **By Location**: Select a city from the location dropdown
2. **By Type**: Choose Full-time, Part-time, Contract, or Remote
3. **Sort Results**: Order by newest, highest salary, or lowest salary
4. **Clear Filters**: Click "Clear Filters" to reset all filters

### Viewing Job Details
1. Click "View Details" on any job card
2. Modal opens with complete job information
3. Review requirements and salary
4. Click "Apply Now" to submit application

### Bookmarking Jobs
1. Click the heart icon (🤍) on any job card
2. Icon turns red (❤️) when saved
3. Click "📌 Saved Jobs" button to view all bookmarked jobs
4. Sidebar opens showing your saved jobs
5. Click heart again to remove from saved

### Theme Toggle
- Click 🌙 icon to switch to dark theme
- Click ☀️ icon to switch back to light theme
- Theme preference is saved automatically

## 🎨 Job Data Structure

Each job includes:
```javascript
{
    id: 1,
    title: "Job Title",
    company: "Company Name",
    location: "City",
    type: "Full-time/Part-time/Contract/Remote",
    salary: "$XXk - $XXk",
    description: "Job description...",
    requirements: ["Requirement 1", "Requirement 2"],
    posted: Date object
}
```

## 📊 Sample Jobs Included

The app includes 12 diverse job listings:
- Senior Frontend Developer
- UX/UI Designer
- Backend Developer
- Product Manager
- DevOps Engineer
- Data Scientist
- Mobile Developer
- Marketing Manager
- Full Stack Developer
- QA Engineer
- Cybersecurity Analyst
- Content Writer

## 🔄 Application Flow

1. **Page Load** → Display loading spinner → Show all jobs
2. **User Searches** → Filter jobs by keyword → Update display
3. **User Filters** → Apply location/type filters → Update results
4. **User Sorts** → Reorder jobs by criteria → Refresh display
5. **User Clicks Job** → Open modal → Show full details
6. **User Bookmarks** → Save to localStorage → Update UI
7. **User Views Saved** → Open sidebar → Display bookmarked jobs

## 💡 Key Features Explained

### Real-Time Search
- Uses `input` event listener for instant feedback
- Case-insensitive matching
- Searches both title and company fields

### Combined Filtering
- Multiple filters work together
- Search + Location + Type all applied simultaneously
- Results update dynamically

### Sorting Algorithm
- Extracts numeric salary values from strings
- Sorts by salary (high/low) or date posted
- Maintains filter state while sorting

### Bookmark System
- Stores job IDs in localStorage
- Persists across browser sessions
- Badge shows count of saved jobs
- Sidebar for easy access

### Responsive Design
- Grid layout adapts to screen size
- Mobile-friendly sidebar (full width)
- Touch-friendly buttons and cards

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🎓 Learning Outcomes

This project demonstrates:
- **Array Methods** - filter(), map(), sort(), find()
- **DOM Manipulation** - Dynamic content rendering
- **Event Handling** - Search, click, change events
- **LocalStorage API** - Data persistence
- **CSS Grid & Flexbox** - Modern layouts
- **Responsive Design** - Mobile-first approach
- **Modal Implementation** - Overlay and popup
- **State Management** - Tracking filters and bookmarks
- **String Manipulation** - Search and matching
- **Date Handling** - Sorting by date

## 🚀 Future Enhancements

- [ ] Integration with real job API (Adzuna, GitHub Jobs)
- [ ] Pagination for large result sets
- [ ] Advanced filters (salary range slider, experience level)
- [ ] User authentication system
- [ ] Application tracking
- [ ] Email alerts for new jobs
- [ ] Resume upload feature
- [ ] Company profiles
- [ ] Job recommendations
- [ ] Share job listings

## 💻 Code Highlights

### Search & Filter Logic
```javascript
// Combines search term with location and type filters
// Updates results in real-time
// Case-insensitive matching
```

### Bookmark System
```javascript
// Toggle save/unsave with single click
// Persists to localStorage
// Updates UI across all views
```

### Modal System
```javascript
// Dynamic content loading
// Smooth animations
// Click outside to close
```

### Sorting Algorithm
```javascript
// Extracts salary from string format
// Sorts by multiple criteria
// Maintains current filters
```

## 📝 Mini Project Description (For Viva)

The Job Search App is a web-based application developed using HTML, CSS, and JavaScript. It enables users to search and filter job listings dynamically. The system uses JavaScript for real-time filtering and DOM manipulation, and localStorage for saving bookmarked jobs. The application demonstrates frontend development concepts such as responsive design, data filtering, and interactive UI components. Key features include real-time search, multi-criteria filtering, job bookmarking, detailed job modals, and theme customization.

## 👨💻 Author

Created as part of 25 Mini Projects series

## 📄 License

Free to use for educational purposes

---

**Find your dream job today! 💼🚀**
