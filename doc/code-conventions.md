**Backend Application  
Development Standards**

Updated Requirements for the Business Model Canvas Backend

Version 2.2 \| 22 July 2026

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Revision highlights</strong></p>
<p>Generic attribute searches now return every matching record instead of forcing LIMIT 1. LIMIT 1 is reserved for queries that intentionally retrieve one record, such as a lookup by a unique email address. The database layer now requires a separate executor for each supported database engine.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

Node.js • Express.js • MySQL • JWT • Portkey • Raw SQL

# Document Contents

- 1\. Project Overview

- 2\. Application Workflow

- 3\. Project Structure

- 4\. Module Responsibilities

- 5\. JavaScript and Code Conventions

- 6\. SQL and Database Rules

- 7\. Authentication Rules

- 8\. Portkey Integration Rules

- 9\. Business Idea Rules

- 10\. Canvas Rules

- 11\. Database Design

- 12\. Audit Column Standards

- 13\. API Design

- 14\. Validation Rules

- 15\. Ownership and Authorization

- 16\. AI Response Validation

- 17\. Security Requirements

- 18\. Environment Variables

- 20\. Core Development Principles

# 1. Project Overview

This project will be a backend-only application built with:

- Node.js

- Express.js

- MySQL

- JWT for authentication

- Portkey for AI model and prompt integration

- Raw SQL queries

- Prettier for code formatting

No frontend and no ORM will be used.

The application will allow users to:

> 1\. Register an account.
>
> 2\. Log in and receive a JWT access token.
>
> 3\. Submit a business idea.
>
> 4\. Generate an AI-enhanced version of the business idea through Portkey.
>
> 5\. Compare the original and AI-enhanced versions.
>
> 6\. Select either the original or AI-enhanced version.
>
> 7\. Generate a Business Model Canvas from the selected business idea.
>
> 8\. Store each generated hypothesis as a separate database record.

# 2. Application Workflow

| **User Registration** |
| --------------------- |

↓

| **User Login** |
| -------------- |

↓

| **Submit Business Idea** |
| ------------------------ |

↓

| **Generate AI-Enhanced Business Idea through Portkey** |
| ------------------------------------------------------ |

↓

| **Display Original and AI-Enhanced Versions** |
| --------------------------------------------- |

↓

| **User Selects One Version** |
| ---------------------------- |

↓

| **Generate Business Model Canvas** |
| ---------------------------------- |

↓

| **Store Generated Hypotheses by Category** |
| ------------------------------------------ |

The AI-enhanced version must be generated before the user can choose between the original and AI-generated versions.

The selected version will become the source content used for Business Model Canvas generation.

# 3. Project Structure

The codebase must follow a modular architecture. Each domain must have its own module, and responsibilities must be separated clearly.

**TEXT**

> src/  
> ├── config/  
> │ ├── app.config.js  
> │ ├── database.config.js  
> │ ├── jwt.config.js  
> │ └── portkey.config.js  
> │  
> ├── constants/  
> │ ├── app.constants.js  
> │ ├── error.constants.js  
> │ ├── http-status.constants.js  
> │ └── pagination.constants.js  
> │  
> ├── utils/  
> │ ├── uuid.util.js  
> │ └── pagination.util.js  
> │  
> ├── db/  
> │ └── mysql/  
> │ ├── mysql.connection.js  
> │ ├── mysql.executor.js  
> │ ├── migrations/  
> │ └── seeds/  
> │  
> ├── middleware/  
> │ ├── authentication.middleware.js  
> │ ├── error.middleware.js  
> │ └── not-found.middleware.js  
> │  
> ├── modules/  
> │ ├── auth/  
> │ │ ├── middleware/  
> │ │ │ ├── login-validation.middleware.js  
> │ │ │ └── registration-validation.middleware.js  
> │ │ ├── auth.controller.js  
> │ │ ├── auth.routes.js  
> │ │ └── auth.service.js  
> │ │  
> │ ├── user/  
> │ │ ├── constants/  
> │ │ │ └── user.constants.js  
> │ │ ├── middleware/  
> │ │ ├── queries/  
> │ │ │ └── user.query.js  
> │ │ ├── services/  
> │ │ │ ├── user-db.service.js  
> │ │ │ ├── user-filter.service.js  
> │ │ │ └── user-helper.service.js  
> │ │ ├── utils/  
> │ │ │ └── user.util.js  
> │ │ ├── user.controller.js  
> │ │ ├── user.routes.js  
> │ │ └── user.service.js  
> │ │  
> │ ├── business-idea/  
> │ │ ├── constants/  
> │ │ ├── middleware/  
> │ │ ├── queries/  
> │ │ │ └── business-idea.query.js  
> │ │ ├── services/  
> │ │ │ ├── business-idea-db.service.js  
> │ │ │ ├── business-idea-helper.service.js  
> │ │ │ └── business-idea-ai.service.js  
> │ │ ├── business-idea.controller.js  
> │ │ ├── business-idea.routes.js  
> │ │ └── business-idea.service.js  
> │ │  
> │ ├── canvas/  
> │ │ ├── constants/  
> │ │ ├── middleware/  
> │ │ ├── queries/  
> │ │ │ ├── canvas.query.js  
> │ │ │ ├── category.query.js  
> │ │ │ └── entry.query.js  
> │ │ ├── services/  
> │ │ │ ├── canvas-db.service.js  
> │ │ │ ├── canvas-generation.service.js  
> │ │ │ └── entry-db.service.js  
> │ │ ├── canvas.controller.js  
> │ │ ├── canvas.routes.js  
> │ │ └── canvas.service.js  
> │ │  
> │ └── portkey/  
> │ ├── constants/  
> │ │ └── portkey.constants.js  
> │ ├── portkey.client.js  
> │ ├── portkey.service.js  
> │ └── portkey-response.mapper.js  
> │  
> ├── app.js  
> └── index.js

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Database-specific structure</strong></p>
<p>If another database engine is introduced, it must receive its own directory containing its own connection, executor, and migrations. If a workflow needs transactions, that engine must also receive its own transaction handler. For example: src/db/postgresql/postgresql.executor.js. Executors must not be shared across database engines.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

# 4. Module Responsibilities

## 4.1 Routes

Route files must:

- Define API endpoints.

- Attach middleware.

- Call the relevant controller method.

- Contain no business logic.

- Contain no SQL logic.

Example responsibility:

**JAVASCRIPT**

> router.post(  
> "/register",  
> registrationValidationMiddleware,  
> authController.registerUser,  
> );

## 4.2 Middleware

Middleware must handle request-level concerns such as:

- Authentication

- Authorization

- Request validation

- UUID validation

- Resource ownership validation

- Error forwarding

- Request preprocessing

Each middleware responsibility should be placed in a separate file.

**TEXT**

> registration-validation.middleware.js  
> login-validation.middleware.js  
> business-idea-validation.middleware.js  
> canvas-access.middleware.js  
> uuid-validation.middleware.js

A single middleware file should not contain several unrelated validation flows.

## 4.3 Controllers

Controllers must remain thin.

A controller may:

- Read validated request data.

- Read authenticated user information.

- Call the appropriate service.

- Return the HTTP response.

- Pass errors to the error middleware.

A controller must not:

- Execute SQL.

- Contain business rules.

- Generate dynamic queries.

- Call Portkey directly.

- Hash passwords.

- Verify ownership.

- Transform large data structures.

- Perform complex validation.

**JAVASCRIPT**

> import { BusinessIdeaService } from "./business-idea.service.js";
>
> export class BusinessIdeaController {  
> constructor() {  
> this.businessIdeaService = new BusinessIdeaService();  
> }
>
> createBusinessIdea = async (req, res, next) =\> {  
> try {  
> const result = await this.businessIdeaService.createBusinessIdea({  
> userId: req.user.id,  
> canvasTypeId: req.body.canvasTypeId,  
> businessIdea: req.body.businessIdea,  
> });
>
> res.status(201).json({  
> success: true,  
> data: result,  
> });  
> } catch (error) {  
> next(error);  
> }  
> };  
> }

## 4.4 Services

Service files must contain business logic.

Services may:

- Coordinate multiple database operations.

- Apply business rules.

- Select between original and AI-generated content.

- Call Portkey-specific services.

- Start and manage transactions.

- Map database records into response objects.

- Verify whether an operation is allowed.

- Coordinate canvas generation.

Service responsibilities should be separated where appropriate.

| **File**                        | **Responsibility**                                                                      |
| ------------------------------- | --------------------------------------------------------------------------------------- |
| business-idea.service.js        | Coordinates the complete business idea workflow.                                        |
| business-idea-db.service.js     | Prepares database operations and delegates execution to the database-specific executor. |
| business-idea-ai.service.js     | Handles AI-enhancement logic through Portkey.                                           |
| business-idea-helper.service.js | Handles reusable business-idea-specific transformations.                                |

## 4.5 Query Files

Query files must contain raw SQL definitions or reusable query-building functions.

They must not:

- Execute queries.

- Import controllers.

- Return HTTP responses.

- Contain Express-specific logic.

- Make business decisions.

SQL query constants and query-builder names must use UPPER_SNAKE_CASE.

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Required multi-record behavior</strong></p>
<p>A reusable search query for a potentially non-unique attribute must return all matching records. It must not automatically use LIMIT 1. The database service should therefore return an array, which may contain zero, one, or many records.</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

**JAVASCRIPT**

> const USER_SEARCHABLE_COLUMNS = Object.freeze({  
> ID: "id",  
> NAME: "name",  
> EMAIL: "email",  
> CREATED_BY: "created_by",  
> });
>
> const FIND_USERS_BY_ATTRIBUTE = (attribute) =\> {  
> const column = USER_SEARCHABLE_COLUMNS\[attribute\];
>
> if (!column) {  
> throw new Error("Invalid user search attribute");  
> }
>
> return \`  
> SELECT  
> id,  
> name,  
> email,  
> created_at,  
> updated_at  
> FROM users  
> WHERE \${column} = ?  
> AND deleted = FALSE;  
> \`;  
> };
>
> const FIND_USER_BY_EMAIL = \`  
> SELECT  
> id,  
> name,  
> email,  
> password_hash  
> FROM users  
> WHERE email = ?  
> AND deleted = FALSE  
> LIMIT 1;  
> \`;
>
> export const userQuery = {  
> FIND_USERS_BY_ATTRIBUTE,  
> FIND_USER_BY_EMAIL,  
> };

LIMIT 1 may be used only when the operation intentionally requires one record, especially when the filtered column is unique, such as users.email or users.id. It must not be added to a general-purpose filter query.

Dynamic table names and column names cannot be parameterized with ? placeholders. They must be selected from an application-controlled allowlist and must never come directly from request input.

## 4.6 Database Execution Layer

Every supported database engine must have a separate executor. The executor contains database-engine-specific query execution behavior and is the only layer that calls the database driver directly.

- MySQL operations use src/db/mysql/mysql.executor.js.

- PostgreSQL operations, if introduced, use src/db/postgresql/postgresql.executor.js.

- Executors must not be shared between different database engines.

- Each database engine must have its own connection implementation. When transactions are needed, it must also have its own transaction implementation.

A database executor must:

- Receive a SQL query and its parameter array.

- Execute the query using the correct database connection or transaction connection.

- Return the raw database result.

- Use parameterized values.

- Support an active transaction connection.

- Remain independent of Express and business logic.

A database executor must not:

- Import controllers.

- Return Express responses or HTTP status codes.

- Validate business rules.

- Decide whether an operation is allowed.

- Transform data into API response objects.

- Contain module-specific behavior.

**JAVASCRIPT**

> import { databasePool } from "./mysql.connection.js";
>
> export class MySqlExecutor {  
> execute = async ({ query, parameters = \[\], connection = null }) =\> {  
> const databaseConnection = connection ?? databasePool;  
> const \[rows\] = await databaseConnection.execute(query, parameters);
>
> return rows;  
> };  
> }
>
> export const mysqlExecutor = new MySqlExecutor();

## 4.7 Database Services

Database service classes prepare database operations and invoke the executor belonging to the configured database engine.

Database service classes must:

- Select the appropriate query.

- Receive query parameters from business service classes.

- Pass the query and parameter values to the database-specific executor.

- Return database results.

- Avoid business decision-making.

- Use parameterized query values.

- Support transaction connections where required.

- Clearly distinguish methods that return one record from methods that return multiple records.

They must not:

- Call the connection pool directly.

- Return Express responses.

- Return HTTP status codes.

- Perform controller responsibilities.

- Contain database connection-management logic.

**JAVASCRIPT**

> import { mysqlExecutor } from "../../../db/mysql/mysql.executor.js";  
> import { userQuery } from "../queries/user.query.js";
>
> export class UserDbService {  
> constructor(executor = mysqlExecutor) {  
> this.executor = executor;  
> }
>
> findUsersByAttribute = async ({  
> attribute,  
> value,  
> connection = null,  
> }) =\> {  
> const query = userQuery.FIND_USERS_BY_ATTRIBUTE(attribute);
>
> return this.executor.execute({  
> query,  
> parameters: \[value\],  
> connection,  
> });  
> };
>
> findUserByEmail = async ({ email, connection = null }) =\> {  
> const rows = await this.executor.execute({  
> query: userQuery.FIND_USER_BY_EMAIL,  
> parameters: \[email\],  
> connection,  
> });
>
> return rows\[0\] ?? null;  
> };  
> }

<table>
<colgroup>
<col style="width: 100%" />
</colgroup>
<thead>
<tr class="header">
<th><p><strong>Method naming rule</strong></p>
<p>Use plural method names for array-returning operations, such as findUsersByAttribute(). Use singular names only for operations that intentionally return one object or null, such as findUserByEmail().</p></th>
</tr>
</thead>
<tbody>
</tbody>
</table>

## 4.8 Utility Files

Global utilities should only contain functions used by multiple modules.

- UUID validation

- Date formatting

- Response shaping

- Pagination calculation

- General object helpers

Module-specific utilities must remain inside their module.

**TEXT**

> modules/user/utils/user.util.js

A utility used only by the user module must not be placed in the global src/utils directory.

# 5. JavaScript and Code Conventions

## 5.1 ES Modules

The project must use ES modules.

**JSON**

> {  
> "type": "module"  
> }

Use:

**JAVASCRIPT**

> import express from "express";  
> export class UserService {}

Do not use:

**JAVASCRIPT**

> const express = require("express");  
> module.exports = UserService;

## 5.2 Class-Based Architecture

Controllers, services, database services, database executors, and external integration clients should use classes. Class names must use PascalCase.

**JAVASCRIPT**

> export class UserService {}  
> export class UserController {}  
> export class MySqlExecutor {}  
> export class PortkeyService {}

Do not use lowercase class names such as:

**JAVASCRIPT**

> class userService {}

## 5.3 Class-Owned Dependency Creation

A class may create the service it owns inside its constructor when that is the established project convention.

**JAVASCRIPT**

> export class AuthController {  
> constructor() {  
> this.authService = new AuthService();  
> }
>
> login = async (req, res, next) =\> {  
> try {  
> const result = await this.authService.login(req.body);
>
> res.status(200).json({  
> success: true,  
> data: result,  
> });  
> } catch (error) {  
> next(error);  
> }  
> };  
> }

## 5.4 Arrow Functions for Class Methods

Controller and middleware methods that are passed directly as callbacks should use arrow functions.

**JAVASCRIPT**

> export class AuthController {  
> constructor() {  
> this.authService = new AuthService();  
> }
>
> login = async (req, res, next) =\> {  
> try {  
> const result = await this.authService.login(req.body);
>
> res.status(200).json({  
> success: true,  
> data: result,  
> });  
> } catch (error) {  
> next(error);  
> }  
> };  
> }

This avoids manually binding methods:

**JAVASCRIPT**

> this.login = this.login.bind(this);

Regular class methods may still be used for internal methods that are not passed as callbacks.

## 5.5 Error Handling

Do not use an async-handler package. Every asynchronous route handler or middleware must use try...catch.

**JAVASCRIPT**

> createUser = async (req, res, next) =\> {  
> try {  
> const result = await this.userService.createUser(req.body);
>
> res.status(201).json({  
> success: true,  
> data: result,  
> });  
> } catch (error) {  
> next(error);  
> }  
> };

All errors must be passed to a centralized error-handling middleware.

**JAVASCRIPT**

> export function errorMiddleware(error, req, res, next) {  
> const statusCode = error.statusCode ?? 500;
>
> res.status(statusCode).json({  
> success: false,  
> message: error.message ?? "Internal server error",  
> });  
> }

## 5.6 Naming Conventions

Use the following conventions:

| **Item**                | **Convention**               | **Example**             |
| ----------------------- | ---------------------------- | ----------------------- |
| Classes                 | PascalCase                   | UserService             |
| Variables               | camelCase                    | userId                  |
| Functions               | camelCase                    | findUsersByAttribute    |
| Files                   | kebab-case                   | user-db.service.js      |
| Database executor files | database-specific kebab-case | mysql.executor.js       |
| SQL constants           | UPPER_SNAKE_CASE             | FIND_USERS_BY_ATTRIBUTE |
| Database tables         | snake_case, plural lowercase | business_ideas          |
| Database columns        | snake_case                   | created_at              |
| Environment variables   | UPPER_SNAKE_CASE             | JWT_SECRET              |

Use one naming style consistently throughout the database.

## 5.7 Formatting

Prettier must be used throughout the project.

Recommended scripts:

**JSON**

> {  
> "scripts": {  
> "dev": "node --watch --env-file=.env src/index.js",  
> "start": "node --env-file=.env src/index.js",  
> "format": "prettier --write .",  
> "format:check": "prettier --check ."  
> }  
> }

Recommended Prettier configuration:

**JSON**

> {  
> "semi": true,  
> "singleQuote": false,  
> "trailingComma": "all",  
> "tabWidth": 2  
> }

# 6. SQL and Database Rules

## 6.1 Raw SQL Only

No ORM may be used. All database operations must use raw SQL through mysql2/promise and the MySQL executor. Query values must be parameterized.

Correct:

**JAVASCRIPT**

> const rows = await mysqlExecutor.execute({  
> query: FIND_USER_BY_EMAIL,  
> parameters: \[email\],  
> });

Incorrect:

**JAVASCRIPT**

> const query = \`SELECT \* FROM users WHERE email = '\${email}'\`;

The incorrect version creates an SQL injection risk.

## 6.2 Dynamic Queries

Reusable operations should use dynamic query builders where appropriate. For example, one update query builder can support multiple optional fields instead of maintaining separate queries for every field combination.

**JAVASCRIPT**

> export function buildUpdateQuery({  
> table,  
> allowedFields,  
> values,  
> whereClause,  
> }) {  
> const updates = \[\];  
> const parameters = \[\];
>
> for (const field of allowedFields) {  
> if (values\[field\] !== undefined) {  
> updates.push(\`\${field} = ?\`);  
> parameters.push(values\[field\]);  
> }  
> }
>
> if (updates.length === 0) {  
> throw new Error("No valid fields were provided for update");  
> }
>
> return {  
> query: \`  
> UPDATE \${table}  
> SET \${updates.join(", ")}  
> WHERE \${whereClause};  
> \`,  
> parameters,  
> };  
> }

Dynamic identifiers such as table names and column names must never come directly from user input. Only allowlisted identifiers may be used.

## 6.3 Multi-Record and Single-Record Queries

- A filter query for a non-unique attribute must return all matching rows.

- A plural database-service method must return an array, even when the array is empty or contains one item.

- LIMIT 1 is permitted only when the operation is explicitly single-record and the result selection is deterministic.

- Unique attributes such as email and id may use dedicated single-record queries.

- Do not silently discard matching rows by applying LIMIT 1 to a reusable generic search query.

## 6.4 Transactions

Transactions must be used when one workflow modifies multiple related tables.

For example, canvas generation may require:

> 1\. Creating a canvas generation record.
>
> 2\. Inserting multiple category entries.
>
> 3\. Updating the selected business idea.
>
> 4\. Recording generation metadata.

All operations must succeed or fail together.

**JAVASCRIPT**

> await connection.beginTransaction();
>
> try {  
> // Execute related database operations through the executor.  
> await connection.commit();  
> } catch (error) {  
> await connection.rollback();  
> throw error;  
> }

## 6.5 UUID Rules

UUIDs should be used for public-facing entity identifiers.

UUIDs must:

- Be generated by the backend.

- Never be trusted directly from request input without validation.

- Be validated before being used in SQL operations.

- Use a consistent UUID version throughout the project.

Recommended entities using UUIDs:

- Users

- Business ideas

- Canvas generations

- Entries

## 6.6 Soft Deletion

Tables that support soft deletion should use a Boolean column:

**SQL**

> deleted BOOLEAN NOT NULL DEFAULT FALSE

Normal queries must exclude deleted records:

**SQL**

> WHERE deleted = FALSE

Deleting a resource should generally update the flag instead of removing the row permanently.

**SQL**

> UPDATE business_ideas  
> SET  
> deleted = TRUE,  
> updated_by = ?,  
> updated_at = CURRENT_TIMESTAMP  
> WHERE id = ?;

# 7. Authentication Rules

## 7.1 Registration

Users must register with:

- Name

- Email

- Password

The backend must:

> 1\. Validate all fields.
>
> 2\. Normalize the email address.
>
> 3\. Check whether the email already exists.
>
> 4\. Hash the password with bcrypt.
>
> 5\. Generate a UUID for the user.
>
> 6\. Store only the password hash.
>
> 7\. Return a safe user object without the password hash.

## 7.2 Login

Users must log in with:

- Email

- Password

The backend must:

> 1\. Normalize the email.
>
> 2\. Find the user by email.
>
> 3\. Reject deleted or disabled users.
>
> 4\. Compare the submitted password with the stored hash.
>
> 5\. Generate a JWT.
>
> 6\. Return the token and safe user information.

## 7.3 JWT

JWT payloads should contain only the minimum required information.

**JSON**

> {  
> "sub": "user-uuid",  
> "email": "user@example.com"  
> }

Do not include:

- Password hashes

- Full user records

- Sensitive configuration

- Large permission objects

Protected routes must require:

**TEXT**

> Authorization: Bearer \<access-token\>

The authentication middleware must:

> 1\. Read the authorization header.
>
> 2\. Validate the Bearer format.
>
> 3\. Verify the token.
>
> 4\. Attach the authenticated user information to req.user.
>
> 5\. Reject expired or invalid tokens.

# 8. Portkey Integration Rules

Portkey integration must remain isolated from controllers and routes.

**FLOW**

> Controller  
> ↓  
> Business Service  
> ↓  
> AI Service  
> ↓  
> Portkey Service  
> ↓  
> Portkey Client

The Portkey module should handle:

- Portkey client initialization

- API keys and configuration

- Prompt IDs

- Request payload construction

- Response extraction

- Provider errors

- Retry behavior when a feature explicitly requires it

- Response validation

- Usage metadata

- Logging and observability identifiers

Prompt IDs and Portkey configuration values must come from environment variables or configuration files.

**ENV**

> PORTKEY_API_KEY=  
> BUSINESS_IDEA_PROMPT_ID=

Controllers must not contain Portkey request payloads.

# 9. Business Idea Rules

A business idea record must store:

- Original user input

- AI-enhanced version

- Selected version

- Selection type

- Canvas type

- User ownership

- Generation status

- Audit information

Suggested selection values:

**TEXT**

> ORIGINAL  
> AI_ENHANCED

Suggested generation statuses:

**TEXT**

> PENDING  
> COMPLETED  
> FAILED

The selected business idea text may either be stored directly or derived from the selection type. Storing it directly can preserve the exact text used during canvas generation.

# 10. Canvas Rules

Supported canvas types:

- Lean Canvas

- Business Model Canvas

- OSEC Canvas

Canvas types should be stored as predefined database records instead of accepting arbitrary names from the request.

| **Code**              | **Name**              |
| --------------------- | --------------------- |
| LEAN_CANVAS           | Lean Canvas           |
| BUSINESS_MODEL_CANVAS | Business Model Canvas |
| OSEC_CANVAS           | OSEC Canvas           |

Each canvas type may have a different collection of categories. Therefore, canvas-category relationships should be stored in a mapping table rather than assuming that every canvas uses the same categories.

# 11. Database Design

## 11.1 Users Table

Suggested table name:

**SQL**

> users

| **Column** | **Type**     | **Rules**         |
| ---------- | ------------ | ----------------- |
| id         | CHAR(36)     | Primary key, UUID |
| name       | VARCHAR(100) | Required          |
| email      | VARCHAR(255) | Required, unique  |
| password   | VARCHAR(255) | Required          |
| created_at | TIMESTAMP    | Required          |
| updated_at | TIMESTAMP    | Required          |
| deleted    | BOOLEAN      | Default FALSE     |

The password column must store only the bcrypt password hash. The original plaintext password must never be stored.

The users table does not require created_by or updated_by unless administrators will create or modify users.

## 11.2 Canvas Table

Suggested table name:

**SQL**

> canvas

| **Column** | **Type**     | **Rules**            |
| ---------- | ------------ | -------------------- |
| id         | CHAR(36)     | Primary key          |
| name       | VARCHAR(100) | Required, unique     |
| created_by | CHAR(36)     | Optional foreign key |
| created_at | TIMESTAMP    | Required             |
| updated_by | CHAR(36)     | Optional foreign key |
| updated_at | TIMESTAMP    | Required             |
| deleted    | BOOLEAN      | Default FALSE        |

Initial values:

**TEXT**

> LEAN_CANVAS  
> BUSINESS_MODEL_CANVAS  
> OSEC_CANVAS

## 11.3 Business Ideas Table

Suggested table name:

**SQL**

> business_ideas

| **Column**       | **Type**    | **Rules**                |
| ---------------- | ----------- | ------------------------ |
| id               | CHAR(36)    | Primary key              |
| user_id          | CHAR(36)    | Foreign key to users     |
| canvas_id        | CHAR(36)    | Foreign key to canvas    |
| original_idea    | TEXT        | Required                 |
| ai_enhanced_idea | TEXT        | Nullable until generated |
| selected_idea    | TEXT        | Nullable until selected  |
| selection_type   | VARCHAR(30) | ORIGINAL or AI_ENHANCED  |
| created_by       | CHAR(36)    | User UUID                |
| created_at       | TIMESTAMP   | Required                 |
| updated_by       | CHAR(36)    | User UUID                |
| updated_at       | TIMESTAMP   | Required                 |
| deleted          | BOOLEAN     | Default FALSE            |

The business idea should not proceed to canvas generation until selected_idea has been populated.

## 11.4 Categories Table

Suggested table name:

**SQL**

> categories

| **Column** | **Type**     | **Rules**            |
| ---------- | ------------ | -------------------- |
| id         | CHAR(36)     | Primary key          |
| code       | VARCHAR(100) | Required, unique     |
| canvas_id  | CHAR(36)     | Foreign key          |
| name       | VARCHAR(100) | Required             |
| created_by | CHAR(36)     | Optional foreign key |
| created_at | TIMESTAMP    | Required             |
| updated_by | CHAR(36)     | Optional foreign key |
| updated_at | TIMESTAMP    | Required             |
| deleted    | BOOLEAN      | Default FALSE        |

Initial Lean Canvas categories:

> 1\. Problem
>
> 2\. Solution
>
> 3\. Value Proposition
>
> 4\. Unfair Advantage
>
> 5\. Customer Segments
>
> 6\. Existing Alternatives
>
> 7\. Key Metrics
>
> 8\. High-Level Concept
>
> 9\. Channels
>
> 10\. Early Adopters
>
> 11\. Cost Structure
>
> 12\. Revenue Streams

Suggested category codes:

**TEXT**

> PROBLEM  
> SOLUTION  
> VALUE_PROPOSITION  
> UNFAIR_ADVANTAGE  
> CUSTOMER_SEGMENTS  
> EXISTING_ALTERNATIVES  
> KEY_METRICS  
> HIGH_LEVEL_CONCEPT  
> CHANNELS  
> EARLY_ADOPTERS  
> COST_STRUCTURE  
> REVENUE_STREAMS

## 11.7 Entries Table

Each hypothesis must be stored as a separate row.

Suggested table name:

**SQL**

> entries

| **Column**           | **Type**    | **Rules**                |
| -------------------- | ----------- | ------------------------ |
| id                   | CHAR(36)    | Primary key              |
| canvas_generation_id | CHAR(36)    | Foreign key              |
| category_id          | CHAR(36)    | Foreign key              |
| entry                | TEXT        | Hypothesis text          |
| state                | VARCHAR(30) | Default HYPOTHESIS       |
| entry_insertion_type | VARCHAR(30) | AI or HUMAN              |
| draft                | BOOLEAN     | AI entries begin as TRUE |
| user_id              | CHAR(36)    | Requesting user          |
| sort_order           | INT         | Position within category |
| version              | INT         | Default 0                |
| created_by           | CHAR(36)    | User UUID                |
| created_at           | TIMESTAMP   | Required                 |
| updated_by           | CHAR(36)    | User UUID                |
| updated_at           | TIMESTAMP   | Required                 |
| deleted              | BOOLEAN     | Default FALSE            |

# 12. Audit Column Standards

All domain tables except users should generally contain:

**TEXT**

> created_by  
> created_at  
> updated_by  
> updated_at  
> deleted

# 13. API Design

Suggested route structure:

| **Area**          | **Method** | **Route**                                              |
| ----------------- | ---------- | ------------------------------------------------------ |
| Authentication    | POST       | /api/auth/register                                     |
| Authentication    | POST       | /api/auth/login                                        |
| Authentication    | GET        | /api/auth/me                                           |
| Canvas Types      | POST       | /api/canvas-types                                      |
| Canvas Types      | GET        | /api/canvas-types                                      |
| Canvas Types      | GET        | /api/canvas-types/:canvasTypeId                        |
| Canvas Types      | PATCH      | /api/canvas-types/:canvasTypeId                        |
| Canvas Types      | DELETE     | /api/canvas-types/:canvasTypeId                        |
| Categories        | POST       | /api/categories                                        |
| Categories        | GET        | /api/categories?canvasTypeId=:canvasTypeId             |
| Categories        | GET        | /api/categories/:categoryId                            |
| Categories        | PATCH      | /api/categories/:categoryId                            |
| Categories        | DELETE     | /api/categories/:categoryId                            |
| Business Ideas    | POST       | /api/business-ideas                                    |
| Business Ideas    | GET        | /api/business-ideas                                    |
| Business Ideas    | GET        | /api/business-ideas/:businessIdeaId                    |
| Business Ideas    | POST       | /api/business-ideas/:businessIdeaId/enhance            |
| Business Ideas    | PATCH      | /api/business-ideas/:businessIdeaId/select             |
| Canvas Generation | POST       | /api/business-ideas/:businessIdeaId/canvas-generations |
| Canvas Generation | GET        | /api/canvas-generations/:canvasGenerationId            |
| Canvas Generation | GET        | /api/canvas-generations/:canvasGenerationId/entries    |
| Entries           | POST       | /api/canvas-generations/:canvasGenerationId/entries    |
| Entries           | PATCH      | /api/entries/:entryId                                  |
| Entries           | DELETE     | /api/entries/:entryId                                  |

# 14. Validation Rules

Validation must be completed before controller execution.

### Registration

- Name is required.

- Email must be valid.

- Passwords must meet minimum security requirements.

- Email must be normalized to lowercase.

### Business Idea

- Canvas type ID must be a valid UUID.

- Business idea text must not be empty.

- Business idea text must meet configured length limits.

- The selected canvas type must exist.

### Business Idea Selection

- Selection type must be either ORIGINAL or AI_ENHANCED.

- AI_ENHANCED cannot be selected unless the AI-generated version exists.

- The business idea must belong to the authenticated user.

### Canvas Generation

- The business idea must belong to the authenticated user.

- A selected idea must already exist.

- The selected canvas type must be active.

- Portkey output must match the expected category structure.

# 15. Ownership and Authorization

Every user-owned resource must be checked against the authenticated user.

A user must not be allowed to:

- Read another user's private business idea.

- Enhance another user's business idea.

- Select another user's business idea version.

- Generate a canvas from another user's business idea.

- Modify another user's entries.

- Delete another user's entries.

Ownership validation should be handled through middleware or service-layer authorization, not inside controllers.

# 16. AI Response Validation

Portkey responses must not be inserted directly into the database without validation.

The application must verify:

- The response is valid JSON where JSON is expected.

- Required categories exist.

- Category names map to known category records.

- Every category value is an array.

- Every entry is a non-empty string.

- Unknown categories are rejected or explicitly handled.

- Duplicate entries are detected where appropriate.

- Maximum entry lengths are enforced.

Invalid AI responses should not create partial database records. Use a transaction when inserting canvas generation data and entries.

# 17. Security Requirements

The application must:

- Hash passwords using bcrypt.

- Never log passwords or JWT secrets.

- Use parameterized SQL query values.

- Allowlist all dynamic SQL identifiers.

- Validate UUIDs.

- Validate and normalize request input.

- Keep secrets in environment variables.

- Use centralized error handling.

- Avoid returning stack traces in production.

- Set reasonable request body limits.

- Apply authentication to protected routes.

- Check ownership before data access.

- Avoid exposing raw database errors.

- Apply rate limiting to login and AI-generation endpoints.

- Validate Portkey responses before storing them.

# 18. Environment Variables

Suggested .env.example:

**ENV**

> PORT=3000
>
> DB_HOST=localhost  
> DB_PORT=3306  
> DB_NAME=  
> DB_USER=  
> DB_PASSWORD=  
> DB_CONNECTION_LIMIT=10  
> DB_QUEUE_LIMIT=0
>
> JWT_SECRET=  
> JWT_EXPIRES_IN=1h
>
> BCRYPT_SALT_ROUNDS=12
>
> AUTH_RATE_LIMIT_WINDOW_MS=900000  
> AUTH_RATE_LIMIT_MAX_ATTEMPTS=5
>
> PORTKEY_API_KEY=  
> BUSINESS_IDEA_PROMPT_ID=

Do not commit the actual .env file.

# 20. Core Development Principles

The project must follow these principles:

> 1\. Routes define endpoints and attach middleware.
>
> 2\. Middleware validates and prepares requests.
>
> 3\. Controllers manage HTTP input and output only.
>
> 4\. Services contain business logic.
>
> 5\. Database services prepare database operations and delegate execution to the database-specific executor.
>
> 6\. Every supported database engine has its own connection, executor, and migrations. Workflows that need transactions use a transaction handler owned by that database engine.
>
> 7\. Database executors execute queries and return raw database results only.
>
> 8\. Query files define reusable raw SQL and allowlisted query-building functions.
>
> 9\. General attribute searches return all matching records and do not use LIMIT 1.
>
> 10\. LIMIT 1 is used only for intentional, deterministic single-record queries.
>
> 11\. Portkey integration remains isolated.
>
> 12\. AI output is always validated before persistence.
>
> 13\. Every user-owned resource requires ownership checks.
>
> 14\. Multi-table operations use transactions.
>
> 15\. Dependencies follow the project constructor convention.
>
> 16\. Classes must never instantiate themselves.
>
> 17\. SQL query constants use uppercase names.
>
> 18\. Dynamic SQL identifiers are selected only from application-controlled allowlists.
>
> 19\. Callback class methods use arrow functions.
>
> 20\. Asynchronous handlers use try...catch.
>
> 21\. Prettier formatting is mandatory.
>
> 22\. Soft-deleted records are excluded by default.
>
> 23\. Each hypothesis is stored as an individual entry row.
>
> 24\. Database and API naming conventions remain consistent.
>
> 25\. Business logic must never be placed in controllers.

# Implementation Checklist

| **Check** | **Requirement**                                                                  |
| --------- | -------------------------------------------------------------------------------- |
| □         | FIND_USERS_BY_ATTRIBUTE does not include LIMIT 1.                                |
| □         | Dedicated single-record queries are used for unique lookups such as email or id. |
| □         | Plural database-service methods return arrays.                                   |
| □         | mysql.executor.js is the only MySQL driver execution layer.                      |
| □         | Database services do not call the connection pool directly.                      |
| □         | Every future database engine receives its own executor.                          |
| □         | Dynamic identifiers are allowlisted.                                             |
| □         | Query values remain parameterized.                                               |
| □         | Transaction connections can be passed through the executor.                      |
