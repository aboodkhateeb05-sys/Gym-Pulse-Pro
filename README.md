## GymPulse Pro

**Gym Membership Subscription & Renewal System**
Software Engineering
Stage 3 MVP
Section S2
Idea 14

GymPulse Pro helps gym receptionists and desk staff maintain a membership register, manage a price list, and record subscriptions and renewals. A subscription connects a member to a plan and a user account. It records the dates, amount paid and current status so staff can review the transaction later.

## how it works

React: React Router and Axios, Render lists and forms, navigate between screens, send API requests and show validation messages.
Laravel API : Authenticate requests with Sanctum, validate input with Form Requests, handle CRUD in controllers and format JSON with API Resources.
MySQL: Store records, resolve relationships and enforce foreign keys. Migrations define the schema.

The repository contains two sibling folders. Run Artisan and Composer inside `backend/`. Run npm inside `frontend/`.

## run locally on Windows

Use PHP 8.3 or later with PDO MySQL, Composer, a Node.js version compatible with the project's Vite release, npm and MySQL. Start the database service first. With XAMPP

1. Prepare an empty database

Use the command "php artisan migrate "to let Laravel create its own tables and the tables I created in migration files
We'll talk about additional tables in the next sections

### 2. configure the API

Edit backend/.env to match the local database.

APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=full-stack
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password

### 3. start the frontend

Open a second terminal at the project root.

Set the API origin in frontend/.env. The Axios client in src/axios/axiosClint.js appends /api to this value.

VITE_API_BAsE_URL=http://localhost:8000

to run the project in local server use "npm run dev" command
(npm run dev) is used in frontend folder to run react/vite side

## database design

The MVP has **four business tables**. Laravel supplies the starting migration for users, which the application also uses as a business entity. Count it once. The remaining three business tables are project-specific.

users : name, email, password Stores application accounts. The User API omits the password.
members : name_full, phone, join_date, expiry_date, status Stores gym members. The expiry date may be empty.
plans : name_plan, duration_days, price_amount, status Defines plans with a positive duration, a nonnegative price and an Active or Inactive status.
subscriptions: member_id, plan_id, user_id, type, start_date, end_date, amount_paid, status Records a New, Renewal, Freeze or Cancel transaction.

Each member, plan can have many subscriptions. Each subscription belongs to one record from each parent table. The form displays names and submits the corresponding IDs. A user account identifies an application user. A member identifies the person receiving gym services.

### the additional tables

Laravel creates its migration history table when migrations are initialized. The other supporting tables below are created when their corresponding migrations run. A table can exist even when the application uses a different storage driver.

migrations: Laravel migration system Migration names and batch numbers used to track schema changes.
password_reset_tokens Default users migration Temporary password reset records.
sessions: Default users migration Session data when the database session driver is used.
cache : Default cache migration Cached values and expiration times for database caching.
cache_locks: Default cache migration Lock owners and expiry times for coordinating concurrent work.
jobs : Default jobs migration Queued work waiting for a database queue worker.
job_batches : Default jobs migration Progress and failure counts for groups of queued jobs.
failed_jobs: Default jobs migration Failure details for queued work that exhausted its retries.
personal_access_tokens: Sanctum migration Hashed API tokens, abilities and related metadata for token authentication.

These tables support the framework and authentication they do not add business modules to the MVP.

## API reference

All paths below include the /api prefix

POST /api/signup, /api/login
GET /api/user Read the signed-in account.
POST /api/logout End access for the current login.
GET, POST /api/{resource} List records or create one.
GET, PUT, PATCH, DELETE /api/{resource}/{id} Read, update or delete one record.

Replace {resource} with users, members, plans or subscriptions. Lists return pages of 10 records in descending ID order. With Axios, the rows are in response.data.data. Pagination details are in response.data.meta. The update forms submit all required fields. Validation failures return HTTP 422.

## demonstration and testing

1. Create a plan named Monthly with a duration of 30 days and a price of 20.00.
2. Add a test member and select that member, the plan and a user in New Subscription.
3. Enter the dates and amount, save, then reopen the subscription to check the saved values.
4. Record a renewal using the same member and verify that both records remain available.
5. Check invalid input with a negative price or an end date before the start date. Use disposable records for deletion tests.

The accompanying Word report summarizes the tester's outcome and includes repeatable checks. The current forms accept dates and payment amounts manually. Saving a subscription alone does not synchronize the member's expiry date or status in the supplied controller. Check these fields separately. Foreign keys may prevent deleting linked records. Preserve payment history when resolving conflicts.

## references

Laravel.com , react.com
