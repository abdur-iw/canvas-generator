# API Testing Guide

Base URL:

```text
http://localhost:3000
```

Use `Content-Type: application/json` for every request with a body.

For protected endpoints, include:

```http
Authorization: Bearer {{token}}
```

## Before Testing

1. Start the API with `npm run dev`.
2. Ensure the database tables and seed data have been created.
3. Run `src/db/mysql/migrations/004_update_categories_code_constraint.sql` once in the VS Code MySQL extension.
4. Register and log in to obtain `{{token}}`.

Suggested variables:

```text
{{token}}
{{canvasTypeId}}
{{temporaryCanvasTypeId}}
{{categoryId}}
{{businessIdeaId}}
{{canvasGenerationId}}
```

The seeded Lean Canvas ID is:

```text
6f7998db-30a9-4aa3-8f25-6ec3ad910a01
```

## Authentication

### Register

```http
POST /api/auth/register
```

```json
{
  "name": "Test User",
  "email": "test.user@example.com",
  "password": "Password123"
}
```

Expected: `201 Created`.

Use a new email if the email has already been registered.

### Login

```http
POST /api/auth/login
```

```json
{
  "email": "test.user@example.com",
  "password": "Password123"
}
```

Expected: `200 OK`. Copy `data.token` into `{{token}}`.

### Current User

```http
GET /api/auth/me
Authorization: Bearer {{token}}
```

Expected: `200 OK` with the logged-in user's safe profile.

## Canvas Types

Every authenticated user can manage this shared catalog in the learning project.

### Create a Temporary Canvas Type

```http
POST /api/canvas-types
Authorization: Bearer {{token}}
```

```json
{
  "name": "API Test Canvas"
}
```

Expected: `201 Created`. Save `data.id` as `{{temporaryCanvasTypeId}}`.

### List Canvas Types

```http
GET /api/canvas-types
Authorization: Bearer {{token}}
```

Expected: `200 OK` with active canvas types.

### Get One Canvas Type

```http
GET /api/canvas-types/{{temporaryCanvasTypeId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`.

### Update a Canvas Type

```http
PATCH /api/canvas-types/{{temporaryCanvasTypeId}}
Authorization: Bearer {{token}}
```

```json
{
  "name": "Updated API Test Canvas"
}
```

Expected: `200 OK`.

### Delete a Canvas Type

Delete its categories first, then run:

```http
DELETE /api/canvas-types/{{temporaryCanvasTypeId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`.

A canvas type with active categories or business ideas returns:

```text
409 CANVAS_TYPE_IN_USE
```

## Categories

The previous nested category route is not used. List categories with the query parameter route below.

### Create a Category

```http
POST /api/categories
Authorization: Bearer {{token}}
```

```json
{
  "canvasTypeId": "{{temporaryCanvasTypeId}}",
  "code": "TEST_CATEGORY",
  "name": "Test Category"
}
```

Expected: `201 Created`. Save `data.id` as `{{categoryId}}`.

`code` is normalized to uppercase and cannot be changed after creation.

### List Categories for a Canvas Type

```http
GET /api/categories?canvasTypeId={{temporaryCanvasTypeId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`.

To list seeded Lean Canvas categories instead:

```http
GET /api/categories?canvasTypeId=6f7998db-30a9-4aa3-8f25-6ec3ad910a01
Authorization: Bearer {{token}}
```

### Get One Category

```http
GET /api/categories/{{categoryId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`.

### Update a Category Name

```http
PATCH /api/categories/{{categoryId}}
Authorization: Bearer {{token}}
```

```json
{
  "name": "Updated Test Category"
}
```

Expected: `200 OK`.

### Delete a Category

```http
DELETE /api/categories/{{categoryId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`. The category is soft-deleted.

## Business Ideas

### Create a Business Idea

Use an active canvas ID. The seeded Lean Canvas ID is used below.

```http
POST /api/business-ideas
Authorization: Bearer {{token}}
```

```json
{
  "canvasTypeId": "6f7998db-30a9-4aa3-8f25-6ec3ad910a01",
  "businessIdea": "A platform that helps early-stage founders turn rough business ideas into structured and testable hypotheses."
}
```

Expected: `201 Created`. Save `data.id` as `{{businessIdeaId}}`.

### List Your Business Ideas

```http
GET /api/business-ideas?page=1&limit=10
Authorization: Bearer {{token}}
```

Expected: `200 OK` with `items`, `page`, `limit`, and `total`.

### Get One Business Idea

```http
GET /api/business-ideas/{{businessIdeaId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK`. Before enhancement, `aiEnhancedIdea` is `null`.

### Enhance a Business Idea with Portkey

This request has no body. The API reads the saved `originalIdea`, sends it to the Portkey prompt, and persists the returned enhanced text.

```http
POST /api/business-ideas/{{businessIdeaId}}/enhance
Authorization: Bearer {{token}}
```

Expected: `200 OK` with `generationStatus: "COMPLETED"` and a populated `aiEnhancedIdea`.

For this endpoint, `.env` must contain valid values for:

```env
PORTKEY_API_KEY=
BUSINESS_IDEA_PROMPT_ID=
```

### Select the Version for Canvas Generation

Select the enhanced version after the enhancement request has completed:

```http
PATCH /api/business-ideas/{{businessIdeaId}}/select
Authorization: Bearer {{token}}
```

```json
{
  "selectionType": "AI_ENHANCED"
}
```

Expected: `200 OK` with the copied `selectedIdea` and `selectionType`.

You can instead select the original text at any time:

```json
{
  "selectionType": "ORIGINAL"
}
```

Trying to select `AI_ENHANCED` before a successful enhancement returns:

```text
400 AI_ENHANCED_IDEA_NOT_AVAILABLE
```

## Canvas Generations

Before testing, run the two Epic 9 SQL migration files in order: `005_add_category_name_constraint.sql`, then `006_create_canvas_generation_tables.sql`. Add your published Portkey canvas-generation prompt ID to `.env` as `CANVAS_GENERATION_PROMPT_ID`, then restart the server.

### Generate a Canvas

The business idea must first have a selected version.

```http
POST /api/business-ideas/{{businessIdeaId}}/canvas-generations
Authorization: Bearer {{token}}
```

Expected: `201 Created`. Save `data.id` as `{{canvasGenerationId}}`.

### Get a Canvas Generation

```http
GET /api/canvas-generations/{{canvasGenerationId}}
Authorization: Bearer {{token}}
```

Expected: `200 OK` with its selected-idea snapshot and canvas type.

### Get Generated Entries

```http
GET /api/canvas-generations/{{canvasGenerationId}}/entries
Authorization: Bearer {{token}}
```

Expected: `200 OK` with entries grouped by category and ordered by `sortOrder`.

## Common Error Checks

| Test                                                    | Expected result                                 |
| ------------------------------------------------------- | ----------------------------------------------- |
| Protected endpoint without a token                      | `401` with `MISSING_TOKEN`                      |
| Invalid UUID in a route or `canvasTypeId` query         | `400` with `INVALID_UUID` or `VALIDATION_ERROR` |
| Unknown active canvas type                              | `404` with `CANVAS_TYPE_NOT_FOUND`              |
| Unknown category                                        | `404` with `CATEGORY_NOT_FOUND`                 |
| Duplicate canvas type name                              | `409` with `CANVAS_TYPE_ALREADY_EXISTS`         |
| Duplicate category code within one canvas type          | `409` with `CATEGORY_CODE_ALREADY_EXISTS`       |
| Duplicate category name within one canvas type          | `409` with `CATEGORY_NAME_ALREADY_EXISTS`       |
| Delete a canvas type that still has categories or ideas | `409` with `CANVAS_TYPE_IN_USE`                 |
| Read another user's business idea                       | `404` with `BUSINESS_IDEA_NOT_FOUND`            |
