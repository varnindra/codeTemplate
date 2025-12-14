# Implementation Plan - API Boilerplate & Code Generator

## Goal Description
Create a robust, production-ready Node.js API boilerplate and a code generator template. The system will be designed to be:
- **Full-Stack Ready:** backend for an Angular 21 (Signals/Zoneless) frontend.
- **Database Agnostic:** Support both MySQL and MSSQL.
- **Secure:** Role-based Authentication with OTP support.
- **Dynamic:** Highly configurable without code changes.
- **Modular:** Pluggable architecture.
- **Generator Friendly:** Templates for rapid CRUD creation.

## Selected Technology Stack
> [!IMPORTANT]
> **Framework**: **NestJS** (Confirmed).
> **ORM**: **TypeORM** (Confirmed).
> **Database**: Validated for **MySQL** and **MSSQL**.

## Proposed Architecture

### 1. Boilerplate Structure
- **Language**: TypeScript
- **Framework**: NestJS (proposed)
- **Database**: TypeORM (MySQL & MSSQL Drivers)
- **Auth**: JWT + Passport (RBAC, OTP integration)
- **Logging**: Winston (Structured Logging)
- **Documentation**: Swagger (OpenAPI)
- **Export**: `exceljs` (Excel), `puppeteer` or `pdfmake` (PDF).
- **Email**: `@nestjs-modules/mailer` + `nodemailer`.

### 2. Core Modules
- **AuthModule**: Login, Register, Forgot Password (OTP), Change Password.
- **DatabaseModule**: Dynamic connection factory based on config.
  - **Feature**: `executeMultipleSQL(queries: string[])`: Transaction-safe execution helper. Required for migrations and user-defined reports.
- **AccessControlModule** [NEW]: Manages `tbl_menus`, `tbl_permissions`, and `tbl_roles`. Handles Field-level security.
- **GeneratorUI**: Web UI for config.
- **ConfigModule**: Loads settings.
- **CommonModule**: Shared utilities, Filters, Interceptors (Response wrapping).
- **Core Business Modules** [NEW]:
  - **WorkflowModule**: State machine engine, approval routing.
  - **NotificationModule**: Gateway for Email (Nodemailer), SMS (Twilio/Msg91), Push (Firebase).
  - **QueueModule**: Background job processing (BullMQ/Redis) for decoupled tasks.
  - **AuditModule**: CDC implementation, keeping history of entity changes.
  - **UIConfigModule**: Dynamic theme settings storage and retrieval.
  - **StorageModule**: Abstract provider for Local, AWS S3, Google Drive.
  - **SystemSettingsModule** [NEW]: Secured endpoints for Super Admin interactions (API Keys, DB Config).
- **ReportingModule** [NEW]: Dynamic query execution, Chart data formatting.
- **AIModule** [NEW]: Service wrapper for multiple LLM providers, Key management (Vault), Prompt template engine.
- **MigrationModule** [NEW]: Scans module folders for `.sql` files, compares with `tbl_migration_log`, executes pending scripts.
- **SecurityModule** [NEW]: Rate limiting, Helmet, CORS configuration.
- **I18nModule** [NEW]: Localization service.
- **DocGeneratorModule** [NEW]: Service that consumes Metadata + LLM to generate `UserManual.pdf` and `TechDocs.md`.


### 3. Code Generator Templates
We will create `hbs` (Handlebars) or `ejs` templates for:
- **Entity**: Database model.
- **DTO**: Data Transfer Objects (Input/Output).
- **Repository**: Data access layer.
- **Service**: Business logic.
- **Controller**: API Endpoints.

## Proposed Changes

### Planning
#### [NEW] [api_architecture.md](file:///d:/temp/codeTemplate/planning/api_architecture.md)
Detailed architectural diagram and flow.

#### [NEW] [api/](file:///d:/temp/codeTemplate/api/)
Root directory for the API project.

### Frontend
#### [NEW] [frontend_specs.md](file:///d:/temp/codeTemplate/planning/frontend_specs.md)
Detailed breakdown of Angular 21 Standalone architecture, Signals, and Zoneless strategy.

## Verification Plan
### Automated Tests
- Run `npm test` to verify unit tests.
- Run `npm run test:e2e` for API endpoint verification.

### Manual Verification
1. Configure connection to MySQL.
2. Configure connection to MSSQL.
3. Verify Application starts with both.
4. Test Login/OTP flow.
