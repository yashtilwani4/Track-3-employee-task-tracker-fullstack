# Employee Task Tracker - Demo Script (30-90 seconds)

This script is designed for a screen recording demonstration of the Employee Task Tracker application.

## Setup Before Recording
1. Ensure backend and frontend are running
2. Database is seeded with sample data
3. Browser is at http://localhost:5173
4. Clear browser cache/cookies for fresh login

## Demo Flow

### 1. Login (5 seconds)
**Action:** 
- Show login page
- Enter credentials: `admin@company.com` / `admin123`
- Click "Sign In"

**Narration:** 
"Welcome to the Employee Task Tracker. Let me sign in as an admin user."

---

### 2. Dashboard Overview (10 seconds)
**Action:**
- Highlight the dashboard statistics cards
- Point to total tasks, pending, in progress, and completed counts
- Show completion percentage bar
- Show team overview

**Narration:**
"The dashboard gives us a quick overview - we have 15 total tasks across our team of 5 employees, with a 27% completion rate."

---

### 3. View Employees (15 seconds)
**Action:**
- Click "Employees" in sidebar
- Show employee cards with task counts
- Click "View Tasks" on one employee card to expand
- Show the tasks assigned to that employee

**Narration:**
"In the Employees section, we can see all team members with their roles and task counts. Let me expand John's tasks to see what he's working on."

---

### 4. Filter Tasks (10 seconds)
**Action:**
- Click "Tasks" in sidebar
- Use status filter dropdown to select "Completed"
- Show filtered results
- Clear filter and use employee filter

**Narration:**
"The Tasks page lets us filter by status, employee, or search. Here are all completed tasks, and now let me filter by a specific employee."

---

### 5. Create New Task (15 seconds)
**Action:**
- Click "Add Task" button
- Fill in the form:
  - Title: "Implement dark mode"
  - Description: "Add dark mode toggle to user settings"
  - Status: "Pending"
  - Assign to: Select an employee
- Click "Create"
- Show success toast notification
- Show new task in the list

**Narration:**
"As an admin, I can create new tasks. Let me add a task to implement dark mode, assign it to Jane, and save it. There's our success notification!"

---

### 6. Update Task Status (10 seconds)
**Action:**
- Find a "Pending" task
- Click the status dropdown on the task card
- Change to "In Progress"
- Show the task updating
- Briefly navigate back to Dashboard to show updated stats

**Narration:**
"Users can update their task status directly from the task card. Let me move this task to In Progress. Notice the dashboard stats update automatically."

---

### 7. Delete Task (Optional - 10 seconds)
**Action:**
- Click "Delete" on a task
- Confirm deletion in the alert
- Show success toast
- Show task removed from list

**Narration:**
"Admins can also delete tasks when needed. Let me remove this test task."

---

### 8. Mobile Responsive (10 seconds)
**Action:**
- Open browser DevTools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Select mobile device (iPhone or similar)
- Show hamburger menu
- Open sidebar
- Navigate between pages

**Narration:**
"The app is fully responsive. On mobile, we have a collapsible sidebar menu, and all features work seamlessly on smaller screens."

---

### 9. Logout (5 seconds)
**Action:**
- Click user profile in sidebar
- Click "Logout" button
- Show redirect to login page

**Narration:**
"And that's the Employee Task Tracker - a complete solution for managing team tasks with role-based access, real-time updates, and a clean, responsive interface."

---

## Alternative Quick Demo (30 seconds)

If you need a shorter demo:

1. **Login** (3s) - Quick login
2. **Dashboard** (5s) - Show stats overview
3. **Tasks** (7s) - Show task list and filters
4. **Create Task** (10s) - Add new task with form
5. **Update Status** (5s) - Change task status

**Quick Narration:**
"This is the Employee Task Tracker. After logging in, the dashboard shows our team's task statistics. We can view, filter, and search all tasks. Admins can create new tasks and assign them to team members. Users can update their task status in real-time. It's a complete, full-stack solution with authentication, role-based access, and a responsive UI."

---

## Tips for Recording

- **Screen Resolution:** Use 1920x1080 for best quality
- **Browser Zoom:** Set to 100% or 90% to show more content
- **Mouse Cursor:** Use a cursor highlighter tool if available
- **Speed:** Move deliberately but not too slowly
- **Preparation:** Practice the flow 2-3 times before recording
- **Audio:** Use a good microphone and quiet environment
- **Editing:** Add text overlays for key features if needed

## Key Features to Highlight

✅ JWT Authentication with role-based access
✅ Real-time dashboard statistics
✅ CRUD operations for employees and tasks
✅ Advanced filtering and search
✅ Responsive mobile-friendly design
✅ Toast notifications for user feedback
✅ Clean, modern UI with TailwindCSS
✅ RESTful API with proper validation
✅ PostgreSQL database with Prisma ORM
✅ Docker support for easy deployment
