---
name: feature-docs
description: Maintain living feature documentation in docs/features/ whenever code changes are made
---
 
# Feature Docs Skill
 
This skill manages the documentation of features within the application. It handles initial setup, scanning the codebase, and ongoing updates.
 
## Workflow
 
### 1. Initial Setup (If `docs/features/` does not exist)
 
Scan the entire codebase and generate a comprehensive feature documentation system:
 
1. Create `docs/features/` directory.
2. Create `docs/features/_template.md` using the template below.
3. Scan routes, components, database schemas, controllers, and middleware to group code into logical features.
4. For each feature, create `docs/features/<feature-name>.md` following the template structure.
5. Create `docs/features/README.md` as an index linking to all features.
 
### 2. Ongoing Feature Work (Code First)
 
When a feature is added or updated:
 
1. **Write/modify the code first**.
2. **If no doc exists:** Create a new doc in `docs/features/<feature-name>.md` based on the template below detailing the new code.
3. **If doc exists:** Read the doc first to understand the architecture, apply code changes, and update the doc.
4. Update the index in `docs/features/README.md` if a new feature doc was created.
 
---
 
## Feature Doc Template
 
Every feature document must follow this structure:
 
```markdown
# Feature: [Feature Name]
 
## Overview
 
[Description of what this feature does, why it exists, and user-facing behavior]
 
## Database
 
### Tables Used
 
| Table | Column | Type | Constraints | Purpose |
| ----- | ------ | ---- | ----------- | ------- |
|       |        |      |             |         |
 
### Relationships
 
- [Describe foreign keys and joins relevant to this feature]
 
## API Endpoints
 
| Method | Route | Controller | Function | Auth | Roles | Request Body | Response |
| ------ | ----- | ---------- | -------- | ---- | ----- | ------------ | -------- |
|        |       |            |          |      |       |              |          |
 
## Frontend
 
- **Components:** [Component names and file paths]
- **Routes:** [URL path and component name]
- **State Management:** [Context/Redux/Zustand details]
 
## Middleware
 
| Middleware | File Path | Purpose | Applied To |
| ---------- | --------- | ------- | ---------- |
|            |           |         |            |
 
## Business Logic & Rules
 
1. [Validation rules, calculations, and constraints]
 
## Complete File Map
 
| File | Type                 | Role in Feature |
| ---- | -------------------- | --------------- |
|      | Server/Client/Shared |                 |
 
## Environment Variables
 
| Variable | Purpose | Required |
| -------- | ------- | -------- |
|          |         |          |
 
## Dependencies
 
- **This Feature Depends On:** [Feature name]
- **Features That Depend On This:** [Feature name]
```
