# Code Generator Specifications

## Goal
To automate the creation of boilerplate code for new API resources.

## 1. Generator Workflow (The "Flow")
1.  **Input (UI/JSON)**: User defines a Resource (e.g., `Customer`) with fields (Name, Email) and rules via the **Web UI**.
2.  **Configuration**: This saves a `customer.config.json` definition.
3.  **Template Engine (Plop.js)**: The system reads the config and inputs it into `Handlebars` templates (`entity.hbs`, `controller.hbs`).
4.  **Artifact Generation** (Files Created):
    -   Backend: `product.service.ts`, `product.controller.ts`, `product.entity.ts`.
    -   Database: `product.sql` (Tables, SPs, Views).
    -   Frontend: No code generated! (The UI reads the metadata dynamically).
5.  **Execution (Migration)**:
    -   The `MigrationModule` detects `product.sql`.
    -   Executes: `CREATE TABLE`, `CREATE PROCEDURE`.
    -   Updates `tbl_menus` with the new page.
6.  **Runtime**:
    -   Angular Frontend fetches "Menu Config" -> Shows new Link.
    -   User clicks Link -> Dynamic Grid renders based on "Field Defs".

## 2. Input Methods
The generator will support three input modes: A. CLI, B. JSON Config, C. Generator UI.

### C. Generator UI (Visual Form Builder)

#### 1. General Settings
- **Identity & Navigation**: Menu Placement, Icon, Display Order.
- **Context Menu Management** [NEW]:
  - Define Right-Click Actions for the List View (e.g., "Edit", "Delete", "Approve").
  - **Conditions**: Show "Approve" only if `Status === 'Pending'`.
  - **Permissions**: Show "Delete" only if user has `CanDelete` right.
- **Features Management**: Add/Edit/Remove features.
- **Default Features**: Excel/PDF Export, Email.
- **System Administration** [NEW]:
  - **Technical User (Super Admin)**: A special role with access to low-level config.
  - **Capabilities**:
    - Manage AI API Keys (Vault).
    - Configure Database Connections.
    - Set up Tenants / License Management.
    - Access System Logs & Health Checks.
    - Use "Theme Configurator" and "File Manager" settings.
  - **Separation**: Regular "Admins" (Business) cannot see these settings.
- **Advanced Features** [NEW]:
  - **Workflow Engine**: Visual State Machine editor (Draft -> Review -> Approve).
  - **Notification Hub**: Central management for Email, SMS, Web Push, and In-App alerts.
  - **Job Queue**: Monitor background tasks (AI processing, report generation) with retry logic.
  - **Audit Logs (CDC)**: Timeline view of "Who changed What, When, and How" (Old vs New values).
  - **Theme Configurator**: Live editor for colors, fonts, and layout density.
  - **File Manager**: Unified interface for Local, S3, and Google Drive storage.
- **Graphical Reports & Dashboards** [NEW]:
  - **Dashboard Builder**: Drag-and-drop widgets (Charts, KPI Cards, Data Tables).
  - **Chart Types**: Bar, Line, Pie, Doughnut, Radar.
  - **Data Source**: Bind widgets to API endpoints or direct SQL queries.
  - **Role-Based Assignment**:
    - Admins create multiple Dashboards (e.g., "Sales Overview", "HR Stats").
    - Assign Dashboards to Roles (Sales Person -> "Sales Overview").
    - **Default Dashboard**: Configurable per role.
  - **Prompts**: Configurable system prompts for specific tasks (e.g., "Summarize", "Explain Error").
  - **Flow**: Graceful degradation if keys are missing (feature disabled, app continues).
- **Internationalization (i18n)** [NEW]:
  - **Backend**: Multi-language support for API error messages and static data.
  - **Frontend**: `Transloco` integration for dynamic label translation.
- **Security Hardening** [NEW]:
  - **Rate Limiting**: Throttling API requests (e.g., 100 req/min).
  - **Headers**: Helmet implementation for secure HTTP headers.
  - **CORS**: Strict domain whitelisting.
- **Documentation Generation** [NEW]:
  - **User Manual**: PDF/HTML guide explaining "How to use this form" (generated via LLM).
  - **Technical Docs**: Markdown file detailing Table Schema, API Endpoints, and DTOs.


#### 2. Field Definition Table
- **Core**: Name, Label, DataType.
- **Control Type**: Auto-suggested based on DataType, but **User Overrideable** (e.g., Change `Input` to `Select`, `Radio`, or `Textarea`).
- **Layout Configuration**:
  - **Span**: Define specific width (e.g., `Span 2`, `Span 3`, or `Full Width`).
  - **Column Break**: Force new line before this field.
  - **Offset**: Skip X columns before starting.
- **Dropdown Configuration** (If Select):
  - **Source**: Define Custom Query / Table.
  - **Actions**: Enable **Refresh List**, **Add New**, **Edit Item**.
  - **Target Component**: Select which form to open in the popup (Auto-suggested, user overrideable).
  - **Auto-Refresh**: Dropdown updates automatically after Add/Edit action.
- **Advanced Props**:
  - **Instructions**: Helper text/Note displayed below the field.
  - **Validations**: JSON-based rules (Min, Max, Regex, Custom Async Validators).
  - **Events/Effects**: Define side-effects (e.g., `OnChange: Update Field B`).
  - **Security**: Field Level Rights.
- **UI/UX**: Icons, Tooltip.
- **Output**: Export/Print flags.

#### 3. Grid / List Configuration [NEW]
- **Headers**: **Fixed/Sticky** by default. Toggle available to switch to "Normal/Scrollable".
- **Columns Metadata**:
  - **Alias**: Custom Header Text.
  - **Alignment**: Left/Center/Right.
  - **DataType**: Text/Number/Date/Currency.
  - **Format**: Specific format string (e.g., `dd-MM-yyyy`, `$0.00`).
- **Row Actions**:
  - **Edit/Delete Icons**: Configurable presence per row.
  - **Navigation**: Define target Route/Component for the action.
- **Features**: Virtual Scrolling for performance, Server-side Sorting/Filtering.

## 2. Generated Artifacts
For a resource named `Product`:

### 1. Entity (`product.entity.ts`)
- TypeORM decorators.

### 2. DTOs
- `create-product.dto.ts`
- `filter-product.dto.ts`

### 3. Service (`product.service.ts`)
- **CRUD Operations**.
- **Context Menu Logic**: Backend validation for actions (e.g., `approveProduct` method).
- **SQL Execution**: Uses `DatabaseService.executeMultipleSQL` for complex multi-step logic if generated.

### 4. Controller (`product.controller.ts`)
- RESTful endpoints.
- **Permissions**: `@RequirePermission` guards.

### 5. Menu / Rights Seed (`product.seed.ts`)
- Inserts Menu Items.
- Inserts Context Menu Actions into `tbl_context_menus` (if applicable).

### 6. SQL Artifacts (`product.sql`) [NEW]
- **Tables**: Create table script.
- **Views**: Standard views for lists/reports.
- **Stored Procedures**: CRUD operations (search, insert, update, soft-delete).
- **Triggers**: Audit trails, data validation.
- **Execution**: System detects pending scripts and executes them (tracked in `tbl_migration_log`).


### 6. Module (`product.module.ts`)
- Dependency registration.

- **Engine**: Plop.js.
- **Frontend Architecture**:
  - **Framework**: Angular 21 (Latest).
  - **Core**: Standalone Components, **Signals** for state, **Zoneless** change detection.
  - **Templates**: New Control Flow (`@if`, `@for`, `@defer`).
  - **Routing**: Functional Guards & Resolvers.
  - **Dynamic Forms**: JSON-driven, Typed Reactive Forms / Signal Forms.
  - **Theme System**: Service to swap CSS variables for colors/fonts at runtime.
  - **UI Lib**: Bootstrap (ngx-bootstrap) with custom SCSS generic wrapper.
