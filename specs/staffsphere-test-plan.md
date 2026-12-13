# StaffSphere Playwright Test Plan

## 1. Purpose and scope

This plan records the pages and behaviors observed in the live StaffSphere demo and defines the proposed end-to-end coverage before automation code is written.

**Application:** https://staffsphere-three.vercel.app  
**Observed build:** frontend-only demo; employee data and session state use browser `localStorage`; no external API or database is connected.  
**Authentication:** the login page describes authentication and password reset as demo/simulated flows. The demo credentials are displayed on the public login page and were used only after the user authorized their use. Credentials must not be copied into source code.

### Observed routes and modules

| Route | Page / module | Observed capabilities |
|---|---|---|
| `/login` | Sign in | Email and password fields, show/hide password, Remember me, Forgot password dialog, Login, Reset, demo account information |
| `/dashboard` | Dashboard | Workforce metrics, department breakdown, recent employees, directory/report links, quick create |
| `/employees` | Employee directory | Search, department/status/type filters, page-size selection, pagination, view/edit/delete actions |
| `/employees/create` | Add employee | Employee form, reset, cancel, save |
| `/employees/:id` | Employee details | Personal/contact and employment information, edit and delete |
| `/employees/edit/:id` | Edit employee | Pre-populated employee form, reset, cancel, update |
| `/departments` | Departments | Department headcount, active-status distribution, average compensation, directory links |
| `/reports` | Workforce reports | Headcount/payroll/average salary, employment-type distribution, department compensation summary, CSV export |
| `/profile` | My Profile | Current demo administrator and session details |
| `/settings` | Settings | Demo data reset, localStorage/environment notice |

The authenticated shell also exposes notifications, an account menu, desktop sidebar collapse, a mobile navigation drawer, and logout confirmation.

## 2. Observed data and safety constraints

- The initial directory showed **5 fictional employee records**: 4 Active and 1 Inactive.
- The directory supports 8 departments: QA, Development, HR, Finance, Marketing, Sales, Administration, and IT Support.
- Employment types shown are Permanent, Contract, and Intern; statuses are Active and Inactive.
- Employee form fields marked required: Employee ID, Full Name, Email Address, Mobile Number, Gender, Date of Birth, Department, Designation, Date of Joining, Salary (Annual USD), Employment Type, and Employment Status. Address is optional.
- Visible input guidance: mobile is exactly 10 digits; salary must be greater than 0 and has a maximum of 10,000,000; address has a 250-character counter.
- Do not use real personal, financial, or sensitive data. Use generated test-only data.
- Create, edit, delete, and reset tests must use an isolated browser context and restore the demo seed state as needed. Do not rely on shared persistent browser data.
- Delete and reset are destructive to the local demo records. Confirm only inside test-owned state. The exploration did not save, edit, delete, or reset records.
- No observed evidence of additional modules such as leave, attendance, payroll processing, roles/permissions, or external email delivery; these are out of scope unless the application owner identifies them.

## 3. Test scenarios

Priority: **P0** = critical path, **P1** = core behavior, **P2** = secondary/edge behavior.  
Types: **POS** = positive, **NEG** = negative, **VAL** = validation, **BND** = boundary, **RESP** = responsive, **REG** = regression.

### A. Authentication and session

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| AUTH-01 | P0 / POS | Open `/login`; verify StaffSphere branding, required email/password controls, Login and Reset buttons, password visibility control, Remember me, and Forgot password entry point are visible and usable. |
| AUTH-02 | P0 / POS | Sign in using credentials supplied through the approved test environment; verify successful navigation to `/dashboard`, administrator identity in the header, and an authenticated session. Do not hardcode credentials. |
| AUTH-03 | P1 / VAL | Submit the login form with both fields empty; verify required-field feedback is shown and no session is created. |
| AUTH-04 | P1 / VAL | Submit with only email or only password; verify the missing field is identified and sign-in is blocked. |
| AUTH-05 | P1 / VAL | Enter a malformed email address; verify format feedback and that sign-in does not proceed. |
| AUTH-06 | P1 / NEG | Submit incorrect credentials; verify the user remains unauthenticated and receives visible, non-sensitive feedback. Confirm the exact message against product expectations. |
| AUTH-07 | P2 / REG | Toggle Show password / Hide password; verify the input visibility changes without changing its value. |
| AUTH-08 | P2 / REG | Enter values and select Reset; verify fields, validation errors, and checkbox state return to the initial form state. |
| AUTH-09 | P1 / POS | Toggle Remember me and sign in; verify the profile’s Remember Me value matches the selected option. Persistence across browser restarts needs product confirmation before asserting it. |
| AUTH-10 | P1 / POS | Open Forgot Password; verify the dialog, registered-email field, Send Reset Link, and close controls. Closing returns to the login form. |
| AUTH-11 | P1 / VAL | Submit the password-reset dialog with an empty or malformed email; verify field-level feedback and no success state. |
| AUTH-12 | P1 / POS | Submit a valid test email to the simulated reset flow; verify a clear simulated confirmation. Do not assert that a real email is sent. |
| AUTH-13 | P0 / NEG | While signed out, navigate directly to an authenticated route such as `/dashboard`; verify redirection to `/login` and no protected content is exposed. |
| AUTH-14 | P1 / POS | Start logout and cancel; verify the current session and page remain active. |
| AUTH-15 | P0 / POS | Confirm logout; verify navigation to `/login`, protected-route access is blocked, and employee localStorage records remain intact as stated by the app. |

### B. Dashboard

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| DASH-01 | P0 / REG | Verify Total, Active, Inactive, Permanent, Contract, and Intern metrics match the current employee records. |
| DASH-02 | P1 / REG | Verify department-wise employee counts agree with the directory and department page, including departments with zero employees. |
| DASH-03 | P1 / POS | Use View All Employees and View Directory; verify navigation to `/employees`. |
| DASH-04 | P1 / POS | Use View Breakdown; verify navigation to `/departments`. |
| DASH-05 | P1 / POS | Use Open Detailed Reports; verify navigation to `/reports`. |
| DASH-06 | P1 / POS | Use Quick Create Employee; verify navigation to the add-employee form without creating a record. |
| DASH-07 | P1 / REG | Verify the recently added employee cards reflect the current records and do not show stale data after a test-only create/update/delete. |

### C. Employee directory and search

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| DIR-01 | P0 / REG | Verify directory heading, record count, table columns, initial page size, seed rows, and pagination summary match the stored records. |
| DIR-02 | P1 / POS | Search by a known employee name, email, or ID; verify matching records are shown. Confirm supported search fields and case-sensitivity from product behavior. |
| DIR-03 | P1 / NEG | Search for a value with no matches; verify the zero-result state and clear-filter/add-employee options are displayed. |
| DIR-04 | P1 / POS | Filter by each available department, employment status, and employment type; verify every result satisfies the selected filter. |
| DIR-05 | P1 / REG | Combine search and multiple filters; verify results satisfy all active criteria and the result count is accurate. |
| DIR-06 | P1 / REG | Clear active filters; verify search and dropdowns return to their defaults and all records reappear. |
| DIR-07 | P1 / BND | Select each supported page size (5, 10, 25, 50); verify the visible row count and summary are correct. Use a test-owned dataset larger than one page to exercise pagination. |
| DIR-08 | P1 / BND | With multiple result pages, verify Next/Prev navigation, correct page indicators, and disabled controls at the first and last pages. Verify filtering resets or clamps the current page correctly. |
| DIR-09 | P2 / RESP | At mobile width, verify search and filters remain usable and the employee table can be inspected without obscuring essential fields or actions. Confirm intended horizontal-scroll behavior. |

### D. Employee details and CRUD

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| EMP-01 | P1 / POS | Open a seeded employee from the directory; verify identity, status/type, personal/contact fields, department, designation, joining date, and salary match the selected record. |
| EMP-02 | P1 / NEG | Open an unknown employee ID directly; verify a clear not-found state or safe redirect, with no unrelated employee details displayed. Confirm the intended route behavior. |
| EMP-03 | P0 / POS | Create a valid employee with all required fields and optional address; verify success feedback, directory/detail values, and updated dashboard, department, and report calculations. Use unique generated test data. |
| EMP-04 | P1 / VAL | Attempt to save with each required field omitted; verify the form blocks creation and identifies missing fields. |
| EMP-05 | P1 / VAL | Enter malformed email values (missing local part/domain or invalid syntax); verify creation/update is blocked with clear feedback. |
| EMP-06 | P1 / BND | Enter mobile values of 9 digits and 11 digits, alphabetic characters, spaces, and punctuation; verify they are rejected. Verify exactly 10 digits are accepted. |
| EMP-07 | P1 / BND | Test salary at 0 and below 0, a valid positive amount, and the visible upper boundary of 10,000,000 and one unit above it. Verify only values greater than 0 and no greater than the supported maximum are accepted; confirm decimal/currency handling. |
| EMP-08 | P2 / BND | Leave Address empty, enter exactly 250 characters, then 251; verify optional behavior and the character counter/maximum behavior. Confirm whether excess input is blocked or produces validation feedback. |
| EMP-09 | P1 / VAL | Exercise malformed or incomplete date input for Date of Birth and Date of Joining; verify required and browser-native validation. Future-date and DOB-before-joining rules are not stated in the UI and need product confirmation. |
| EMP-10 | P1 / REG | Attempt duplicate Employee ID and duplicate email using test-only records; verify the intended uniqueness rule. Uniqueness is not documented in the observed UI and needs product confirmation. |
| EMP-11 | P1 / REG | Use Reset Form after entering values; verify fields and validation messages return to their initial state without saving. |
| EMP-12 | P1 / REG | Use Cancel after entering values; verify navigation away without creating or changing a record. |
| EMP-13 | P0 / POS | Open Edit for a seeded employee; verify all form fields are pre-populated accurately. Change valid fields and update; verify the directory, detail page, dashboard, department, and reports reflect the update. |
| EMP-14 | P1 / VAL | Attempt an edit with invalid required fields, email, mobile, or salary; verify update is blocked and existing data remains unchanged. |
| EMP-15 | P1 / REG | Make unsaved edits and select Reset Form or Cancel; verify reset/cancel behavior and that persisted data is unchanged. |
| EMP-16 | P0 / POS | Start deletion and cancel; verify the employee remains in the directory and counts are unchanged. |
| EMP-17 | P0 / POS | Confirm deletion in an isolated test context; verify the record is removed from directory/details and all related metrics/reports update. Restore the seed state after the test. |

### E. Departments and reports

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| DEPT-01 | P1 / REG | Verify all eight observed department cards, headcount, active/inactive distribution, and average salary against current employee records. Empty departments should display the app’s empty-value representation. |
| DEPT-02 | P1 / POS | Use a department’s View in Directory link; verify navigation to `/employees`. Whether the destination should retain a department filter needs product confirmation; the observed link points to the directory route. |
| DEPT-03 | P1 / REG | After a test-only employee create/update/delete, verify the affected department totals and compensation values recalculate. |
| REP-01 | P0 / REG | Verify total headcount, active/inactive split, annual payroll, and average salary against the test dataset. Confirm whether inactive records are intentionally included in compensation calculations. |
| REP-02 | P1 / REG | Verify employment-type counts and percentages sum to the total population and are recalculated after test-only changes. |
| REP-03 | P1 / REG | Verify department compensation summary includes all observed departments and handles zero-staff departments consistently. |
| REP-04 | P1 / POS | Export CSV; verify a download occurs and its headers/rows and computed values match the current records. Do not leave generated files in the repository. |

### F. Profile, settings, notifications, and navigation

| ID | Priority / type | Scenario and expected result |
|---|---|---|
| PROFILE-01 | P1 / REG | Verify My Profile shows the current administrator identity, email, session mode, Remember Me state, and signed-in timestamp. |
| SET-01 | P1 / REG | Verify Settings describes local demo data and shows the current employee-record count. |
| SET-02 | P1 / POS | In an isolated browser context, reset demo data; verify the initial five fictional records are restored and the session remains signed in. Do not run against user/shared browser state. |
| NOTIF-01 | P2 / POS | Open Notifications; verify the listed messages and unread badge are visible and the panel can be dismissed. |
| NOTIF-02 | P2 / REG | Use Mark all read; verify the unread state/badge updates consistently. Confirm whether read state should persist after reload. |
| NAV-01 | P1 / REG | Verify all sidebar links navigate to their observed routes and identify the current page. |
| NAV-02 | P2 / POS | On desktop, collapse and re-expand the sidebar; verify content remains usable and control labels/state are accessible. |
| NAV-03 | P1 / RESP | At mobile viewport widths, verify the navigation drawer opens, closes, navigates correctly, and does not leave a blocking overlay behind. |
| NAV-04 | P1 / RESP | Check login and every authenticated module at representative desktop and mobile widths; verify controls are visible, operable, and content is not unintentionally clipped or overlapping. |

## 4. Cross-browser and responsive coverage

Run the critical authentication, navigation, directory, create/edit validation, details, and report scenarios on Chromium, Firefox, and WebKit desktop projects. Run responsive smoke coverage at a desktop viewport and representative mobile widths, including mobile navigation, login, dashboard, directory, and employee forms. Browser/device emulation should be treated as viewport and interaction coverage, not as proof of physical-device behavior.

The existing Playwright config already declares Chromium, Firefox, and WebKit desktop projects. Mobile projects are currently commented out; screenshots and video are not configured, and tracing is currently set to `on-first-retry`.

## 5. Execution notes and open product questions

1. Provide test credentials through environment/configuration at implementation time; never embed them in tests or reports.
2. Keep tests independent. CRUD and reset scenarios should use isolated storage and deterministic setup/cleanup.
3. Use explicit assertions for both UI feedback and resulting data. Avoid asserting unverified copy or implementation details.
4. Confirm the intended behavior for Remember me persistence, reset-password confirmation, duplicate Employee ID/email handling, employee date rules, address overflow, report inclusion of inactive employees, and department-link filtering before locking those assertions.
5. The app describes its login, reset, and data persistence as frontend demo behavior. E2E tests can verify the UI and localStorage-backed workflows, not real server-side authentication, email delivery, or database persistence.

## 6. Existing project baseline (read-only inspection)

- `package.json` already includes `@playwright/test`, `allure-commandline`, and `allure-playwright`; no npm scripts are configured.
- `playwright.config.ts` uses `tests/`, HTML reporting, Chromium/Firefox/WebKit desktop projects, and trace collection on first retry. Mobile projects are commented out. Screenshots/videos are not configured.
- `tests/example.spec.ts` contains unrelated `playwright.dev` examples; `tests/seed.spec.ts` is an empty placeholder.
- No automation code or existing project configuration was changed during this planning phase.

