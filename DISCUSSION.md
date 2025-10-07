## Changelog

1. DB Schema Changes

- changed phone number from bigint to varchar with max length 20
- made createdAt notNull with default current time and added normalized timestamp for more accurate time keeping 
- added type to jsonb specialties field as well as removed payload as column name
- added state as column for less ambiguity with two character limit
- added character limits for first name, last name, and city
- changed primary key from serial to uuid as application may not stay internal and need to be consumed by outside APIs 
- added indexes on fields most likely to be sorted/filtered as performance optimization
- added validation to make sure phone numbers are unique
- added validation that yoe of can't be negative number

2. Backend Changes

- updated db/index.ts to fail if no DATABASE_URL is present and avoid using mock data since database is setup
- removed unused imports throughout project
- added idemptotent insert using uuid as primary key for seed route (can't be used in production environment as this shouldn't need seeding)
- added try/catch and better error handling around async calls

3. Frontend Changes
- removed anti pattern document.getElementById, using state instead
- implemented better searching through table
- added keys for list items/rows
- better error handler around UI errors and fetching errors
- added SWR for better ui reactivity
- changed component function from Home to Page
- made body more tailwind friendly in app/layout.tsx
- added table column for State
- better style of table


4. Changes if I had more time.
- updatedAt field that syncs with createdAt when advocate is created and then changes if/when advocate updates
- normalize the phone number in the table 1 (XXX) XXX-XXXX
- broken out the table into its own component
- more and better UI style, option to click into table and get more details on advocate, view photo, more of a profile
- tightened up the pagination presentation when it scrolls and loads more advocates, fix white space after scrolling
- add unit tests for backend api
- add cypress testing for ui changes
- better implemntation of tailwind config for background Image
