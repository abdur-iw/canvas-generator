## User Table

| Column       | Type           | Rules                      |
| ------------ | -------------- | -------------------------- |
| `id`         | `CHAR(36)`     | Primary key, UUID          |
| `name`       | `VARCHAR(100)` | Required                   |
| `email`      | `VARCHAR(255)` | Required, unique           |
| `password`   | `VARCHAR(255)` | Required; bcrypt hash only |
| `disabled`   | `BOOLEAN`      | Default `FALSE`            |
| `created_at` | `TIMESTAMP`    | Required                   |
| `updated_at` | `TIMESTAMP`    | Required                   |
| `deleted`    | `BOOLEAN`      | Default `FALSE`            |

## Canvas Table

| Column       | Type           | Rules                         |
| ------------ | -------------- | ----------------------------- |
| `id`         | `CHAR(36)`     | Primary key                   |
| `name`       | `VARCHAR(100)` | Required, unique              |
| `created_by` | `CHAR(36)`     | Required foreign key to users |
| `created_at` | `TIMESTAMP`    | Required                      |
| `updated_by` | `CHAR(36)`     | Required foreign key to users |
| `updated_at` | `TIMESTAMP`    | Required                      |
| `deleted`    | `BOOLEAN`      | Default `FALSE`               |

## Business Idea Table

| Column              | Type          | Rules                                                     |
| ------------------- | ------------- | --------------------------------------------------------- |
| `id`                | `CHAR(36)`    | Primary key                                               |
| `user_id`           | `CHAR(36)`    | Foreign key to users                                      |
| `canvas_id`         | `CHAR(36)`    | Foreign key to canvas types                               |
| `original_idea`     | `TEXT`        | Required                                                  |
| `ai_enhanced_idea`  | `TEXT`        | Nullable until generated                                  |
| `selected_idea`     | `TEXT`        | Nullable until selected                                   |
| `selection_type`    | `VARCHAR(30)` | Nullable until selected; then `ORIGINAL` or `AI_ENHANCED` |
| `generation_status` | `VARCHAR(30)` | Default `PENDING`; `PENDING`, `COMPLETED`, or `FAILED`    |
| `created_by`        | `CHAR(36)`    | Required foreign key to users                             |
| `created_at`        | `TIMESTAMP`   | Required                                                  |
| `updated_by`        | `CHAR(36)`    | Required foreign key to users                             |
| `updated_at`        | `TIMESTAMP`   | Required                                                  |
| `deleted`           | `BOOLEAN`     | Default `FALSE`                                           |

## Category Table

| Column       | Type           | Rules                         |
| ------------ | -------------- | ----------------------------- |
| `id`         | `CHAR(36)`     | Primary key                   |
| `code`       | `VARCHAR(100)` | Required, unique              |
| `canvas_id`  | `CHAR(36)`     | Foreign key                   |
| `name`       | `VARCHAR(100)` | Required                      |
| `created_by` | `CHAR(36)`     | Required foreign key to users |
| `created_at` | `TIMESTAMP`    | Required                      |
| `updated_by` | `CHAR(36)`     | Required foreign key to users |
| `updated_at` | `TIMESTAMP`    | Required                      |
| `deleted`    | `BOOLEAN`      | Default `FALSE`               |

## Entry Table

| Column                 | Type          | Rules                      |
| ---------------------- | ------------- | -------------------------- |
| `id`                   | `CHAR(36)`    | Primary key                |
| `canvas_generation_id` | `CHAR(36)`    | Foreign key                |
| `category_id`          | `CHAR(36)`    | Foreign key                |
| `entry`                | `TEXT`        | Hypothesis text            |
| `state`                | `VARCHAR(30)` | Default `HYPOTHESIS`       |
| `entry_insertion_type` | `VARCHAR(30)` | `AI` or `HUMAN`            |
| `draft`                | `BOOLEAN`     | AI entries begin as `TRUE` |
| `user_id`              | `CHAR(36)`    | Requesting user            |
| `sort_order`           | `INT`         | Position within category   |
| `version`              | `INT`         | Default `0`                |
| `created_by`           | `CHAR(36)`    | User UUID                  |
| `created_at`           | `TIMESTAMP`   | Required                   |
| `updated_by`           | `CHAR(36)`    | User UUID                  |
| `updated_at`           | `TIMESTAMP`   | Required                   |
| `deleted`              | `BOOLEAN`     | Default `FALSE`            |
