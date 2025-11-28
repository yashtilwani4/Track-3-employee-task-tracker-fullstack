# Testing Guide

Comprehensive guide for testing the Employee Task Tracker application.

## Manual Testing Checklist

### Authentication Tests

#### Login
- [ ] Login with valid admin credentials
- [ ] Login with valid user credentials
- [ ] Login with invalid email
- [ ] Login with invalid password
- [ ] Login with empty fields
- [ ] Verify JWT token is stored in localStorage
- [ ] Verify redirect to dashboard after login

#### Authorization
- [ ] Access protected routes without token (should redirect to login)
- [ ] Access admin-only features as user (should show error)
- [ ] Token expiration handling
- [ ] Logout functionality

### Dashboard Tests

- [ ] View total tasks count
- [ ] View pending tasks count
- [ ] View in-progress tasks count
- [ ] View completed tasks count
- [ ] View completion percentage
- [ ] View total employees count
- [ ] View task status breakdown chart
- [ ] Verify statistics update after task changes

### Employee Management Tests

#### View Employees
- [ ] View all employees list
- [ ] View employee cards with correct information
- [ ] View task count per employee
- [ ] Expand employee card to view tasks
- [ ] View employee tasks with correct status

#### Create Employee (Admin Only)
- [ ] Create employee with valid data
- [ ] Create employee with duplicate email (should fail)
- [ ] Create employee with invalid email format
- [ ] Create employee with short password (< 6 chars)
- [ ] Create employee with missing required fields
- [ ] Verify new employee appears in list
- [ ] Verify success toast notification

#### Update Employee (Admin Only)
- [ ] Update employee name
- [ ] Update employee role
- [ ] Update employee email
- [ ] Update employee password
- [ ] Update with duplicate email (should fail)
- [ ] Verify changes are saved
- [ ] Verify success toast notification

#### Delete Employee (Admin Only)
- [ ] Delete employee
- [ ] Confirm deletion dialog
- [ ] Cancel deletion
- [ ] Verify employee is removed from list
- [ ] Verify associated tasks are deleted (cascade)
- [ ] Verify success toast notification

### Task Management Tests

#### View Tasks
- [ ] View all tasks list
- [ ] View task with employee information
- [ ] View task creation date
- [ ] View task status badge
- [ ] View task description

#### Filter Tasks
- [ ] Filter by status: Pending
- [ ] Filter by status: In Progress
- [ ] Filter by status: Completed
- [ ] Filter by employee
- [ ] Filter by status AND employee
- [ ] Search tasks by title
- [ ] Search tasks by description
- [ ] Clear filters

#### Create Task (Admin Only)
- [ ] Create task with all fields
- [ ] Create task without description (optional field)
- [ ] Create task with invalid employee ID
- [ ] Create task with missing required fields
- [ ] Create task with short title (< 3 chars)
- [ ] Verify new task appears in list
- [ ] Verify success toast notification

#### Update Task
- [ ] Update task status (admin)
- [ ] Update task status (owner)
- [ ] Update task status (non-owner user - should fail)
- [ ] Update task title
- [ ] Update task description
- [ ] Update task employee assignment
- [ ] Verify changes are saved
- [ ] Verify success toast notification
- [ ] Verify dashboard stats update

#### Delete Task (Admin Only)
- [ ] Delete task
- [ ] Confirm deletion dialog
- [ ] Cancel deletion
- [ ] Verify task is removed from list
- [ ] Verify success toast notification
- [ ] Verify dashboard stats update

### UI/UX Tests

#### Responsive Design
- [ ] Test on desktop (1920x1080)
- [ ] Test on laptop (1366x768)
- [ ] Test on tablet (768x1024)
- [ ] Test on mobile (375x667)
- [ ] Sidebar collapses on mobile
- [ ] Hamburger menu works
- [ ] Forms are usable on mobile
- [ ] Cards stack properly on mobile

#### Navigation
- [ ] Navigate to Dashboard
- [ ] Navigate to Employees
- [ ] Navigate to Tasks
- [ ] Active route is highlighted
- [ ] Sidebar closes after navigation (mobile)
- [ ] Browser back/forward buttons work

#### Loading States
- [ ] Loading spinner on login
- [ ] Loading spinner on dashboard
- [ ] Loading spinner on employees page
- [ ] Loading spinner on tasks page
- [ ] Loading spinner when expanding employee tasks

#### Error Handling
- [ ] Display error toast on API failure
- [ ] Display validation errors on forms
- [ ] Handle network errors gracefully
- [ ] Handle 401 errors (redirect to login)
- [ ] Handle 403 errors (show permission error)
- [ ] Handle 404 errors (show not found)

#### Notifications
- [ ] Success toast on login
- [ ] Success toast on create
- [ ] Success toast on update
- [ ] Success toast on delete
- [ ] Error toast on failure
- [ ] Toast auto-dismisses after 3 seconds

### Performance Tests

- [ ] Dashboard loads in < 2 seconds
- [ ] Employee list loads in < 1 second
- [ ] Task list loads in < 1 second
- [ ] Filtering is instant
- [ ] Search is responsive
- [ ] No memory leaks (check DevTools)

### Security Tests

- [ ] Passwords are not visible in network requests
- [ ] JWT token is not exposed in URL
- [ ] Admin routes are protected
- [ ] Users cannot access other users' data
- [ ] SQL injection attempts are blocked
- [ ] XSS attempts are blocked

---

## API Testing with Postman

### Setup
1. Import `backend/postman/Employee-Task-Tracker.postman_collection.json`
2. Set `baseUrl` variable to `http://localhost:3000`
3. Run "Login" request first to get token

### Test Scenarios

#### Authentication Flow
1. Login with admin credentials
2. Verify token is returned
3. Use token in subsequent requests
4. Test expired token handling

#### CRUD Operations
1. Create employee
2. Get all employees
3. Get employee by ID
4. Update employee
5. Delete employee

#### Task Filtering
1. Get all tasks
2. Get tasks by status
3. Get tasks by employee
4. Get tasks with search
5. Combine multiple filters

#### Dashboard
1. Get dashboard stats
2. Verify counts match database
3. Verify percentage calculation

---

## Automated Testing (Recommended)

### Backend Unit Tests (Jest + Supertest)

```javascript
// Example: tests/auth.test.js
describe('Authentication', () => {
  test('POST /api/auth/login - success', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@company.com', password: 'admin123' });
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
    expect(response.body.user.email).toBe('admin@company.com');
  });

  test('POST /api/auth/login - invalid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@company.com', password: 'wrong' });
    
    expect(response.status).toBe(401);
    expect(response.body).toHaveProperty('error');
  });
});
```

### Frontend Unit Tests (Jest + React Testing Library)

```javascript
// Example: tests/Login.test.jsx
describe('Login Component', () => {
  test('renders login form', () => {
    render(<Login />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  test('submits form with valid data', async () => {
    render(<Login />);
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'admin@company.com' }
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'admin123' }
    });
    fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
    
    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalled();
    });
  });
});
```

### E2E Tests (Cypress)

```javascript
// Example: cypress/e2e/task-management.cy.js
describe('Task Management', () => {
  beforeEach(() => {
    cy.login('admin@company.com', 'admin123');
  });

  it('creates a new task', () => {
    cy.visit('/tasks');
    cy.contains('Add Task').click();
    cy.get('input[name="title"]').type('New Test Task');
    cy.get('textarea[name="description"]').type('Test description');
    cy.get('select[name="employeeId"]').select('John Doe');
    cy.contains('Create').click();
    cy.contains('Task created successfully').should('be.visible');
    cy.contains('New Test Task').should('be.visible');
  });

  it('filters tasks by status', () => {
    cy.visit('/tasks');
    cy.get('select[name="status"]').select('Completed');
    cy.get('[data-testid="task-card"]').each(($el) => {
      cy.wrap($el).should('contain', 'Completed');
    });
  });
});
```

---

## Load Testing (Artillery)

```yaml
# artillery-config.yml
config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: 'Get Tasks'
    flow:
      - post:
          url: '/api/auth/login'
          json:
            email: 'admin@company.com'
            password: 'admin123'
          capture:
            - json: '$.token'
              as: 'token'
      - get:
          url: '/api/tasks'
          headers:
            Authorization: 'Bearer {{ token }}'
```

Run with: `artillery run artillery-config.yml`

---

## Database Testing

### Test Data Integrity
```sql
-- Check for orphaned tasks
SELECT * FROM tasks WHERE employeeId NOT IN (SELECT id FROM employees);

-- Check for duplicate emails
SELECT email, COUNT(*) FROM employees GROUP BY email HAVING COUNT(*) > 1;

-- Verify cascade delete
DELETE FROM employees WHERE id = 1;
SELECT * FROM tasks WHERE employeeId = 1; -- Should return 0 rows
```

### Performance Testing
```sql
-- Test query performance
EXPLAIN ANALYZE SELECT * FROM tasks WHERE status = 'Pending';
EXPLAIN ANALYZE SELECT * FROM tasks WHERE employeeId = 2;
```

---

## Browser Compatibility Testing

Test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)

---

## Accessibility Testing

### Manual Checks
- [ ] Keyboard navigation works
- [ ] Tab order is logical
- [ ] Focus indicators are visible
- [ ] Screen reader compatibility
- [ ] Color contrast meets WCAG AA
- [ ] Text is resizable
- [ ] No keyboard traps

### Tools
- Lighthouse (Chrome DevTools)
- axe DevTools
- WAVE Browser Extension

---

## Test Results Template

```markdown
## Test Results - [Date]

### Environment
- OS: Windows 11
- Browser: Chrome 120
- Node: 18.17.0
- Database: PostgreSQL 15

### Summary
- Total Tests: 50
- Passed: 48
- Failed: 2
- Skipped: 0

### Failed Tests
1. **Test Name**: Update task as non-owner
   - **Expected**: 403 Forbidden
   - **Actual**: 200 OK
   - **Fix**: Add ownership check in controller

2. **Test Name**: Mobile sidebar animation
   - **Expected**: Smooth transition
   - **Actual**: Janky animation
   - **Fix**: Add will-change CSS property

### Performance Metrics
- Dashboard load: 1.2s
- Task list load: 0.8s
- API response time: 45ms avg

### Notes
- All critical paths working
- Minor UI issues on Safari
- Performance is acceptable
```

---

## Continuous Testing

### Pre-commit Checks
```bash
# Run linting
npm run lint

# Run unit tests
npm test

# Check build
npm run build
```

### CI/CD Pipeline
```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
      - run: npm run build
```

---

## Bug Report Template

```markdown
**Title**: Brief description

**Environment**:
- OS: 
- Browser: 
- Version: 

**Steps to Reproduce**:
1. Go to...
2. Click on...
3. See error

**Expected Behavior**:
What should happen

**Actual Behavior**:
What actually happens

**Screenshots**:
If applicable

**Console Errors**:
Any error messages

**Additional Context**:
Any other relevant information
```

---

## Testing Best Practices

1. **Test Early and Often**: Don't wait until the end
2. **Automate When Possible**: Save time with automated tests
3. **Test Real Scenarios**: Use realistic data and workflows
4. **Test Edge Cases**: Empty states, max values, special characters
5. **Test Error Paths**: Not just happy paths
6. **Document Issues**: Keep track of bugs and fixes
7. **Regression Testing**: Re-test after fixes
8. **Performance Monitoring**: Track metrics over time

---

Happy Testing! 🧪
