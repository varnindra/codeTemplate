# Frontend Architecture & Specifications

## 1. Core Framework
- **Framework**: **Angular 21** (Latest Stable).
- **Architecture**: **Standalone-first** (No NgModules). `bootstrapApplication()` entry point.
- **Reactivity**: **Signals-first**. Use `signal()`, `computed()`, and `effect()` for local state.
- **Change Detection**: **Zoneless** enabled. Explicit control via signals.
- **Async**: RxJS restricted to HTTP streams and complex event handling.
- **Build System**: Vite + esbuild (Faster builds/HMR).
- **SSR**: Hydration enabled for better performance/SEO.

## 2. Dynamic Form Engine
The heart of the application is the `DynamicFormRenderer`.
- **Input**:
  - `FormDefinition`: JSON object describing fields.
  - `LayoutDefinition`: JSON object describing grid (Rows, Columns, Tabs).
- **Process**:
  - **Templates**: Strict usage of **New Control Flow** (`@if`, `@for`, `@switch`).
  - **Layout Engine**: CSS-Grid based system (12-column grid).
    - Fields support `grid-column: span X` or `grid-column: 1 / -1` (Full Width).
  - **Lazy Loading**: Use `@defer` for heavy custom controls (e.g., Rich Text Editor).
  - **State**: Signal-based validation and value tracking.
  - **Type Safety**: **Typed Reactive Forms** (`FormControl<string>`) or emerging **Signal Forms**.
- **Extensibility**: Custom controls registered via `Providable` tokens.

## 3. Router & Guards
- **Guards/Resolvers**: **Functional** only (functions, not classes).
- **Lazy Loading**: `loadComponent: () => import(...)`.

## 3. Theme Service
To support "10-15 switchable themes":
- **Technology**: CSS Custom Properties (Variables) on `:root`.
- **Function**:
  - `ThemeService.setTheme('dark-blue')` loads a JSON config.
  - Updates `--primary-color`, `--font-family`, `--spacing-unit` dynamically.
- **Storage**: User preference persisted in `localStorage` and Backend User Profile.

## 4. Internationalization (i18n)
- **Library**: `@ngneat/transloco` (Preferred over standard i18n for runtime switching).
- **Asset Loading**: Lazy load JSON translation files per module.
- **Flow**: User selects Language -> `TranslocoService` loads JSON -> Pipes update UI instantly.

## 5. Shared Component Library
We will wrap `ngx-bootstrap` or Material components to ensure consistent branding.
- `app-input`: Standardized text input with error handling.
- `app-select` (Smart Dropdown):
  - **Virtual Scrolling**: Capability to handle 10k+ items (Windowing).
  - **Server-side Search**: Type-to-search queries API.
  - **Lazy Loading**: Fetches data only when opened.
  - **Inline Actions**:
    - `(onAdd)`: Opens generic `ComponentLoaderDialog`.
    - `(onEdit)`: Passes ID to dialog.
    - **App State**: Uses Signals to refetch list data efficiently upon dialog close.
- `app-datatable`:
  - Wrapper around AG-Grid or Material Table.
  - **Fixed Headers**: CSS `position: sticky` implementation, toggleable via config.
  - **Server-side Pagination**: Built-in.
- `app-confirm-dialog`: Generic service-callable dialog.

## 6. Security
- **Interceptors**:
  - `AuthInterceptor`: Attaches JWT.
  - `ErrorInterceptor`: Global error handling (401 -> Redirect to Login).
- **Guards**: `AuthGuard`, `RoleGuard`, `PermissionGuard`.

## 7. Mobile & Native Architecture (Capacitor)
### Build Process
- **Compiler**: Uses the standard **Angular Compiler** (`ng build`).
- **Packaging**: Capacitor takes the `dist/` output and wraps it in a Native WebView Container.
- **No Separate Build Logic**: One build command creates the assets for Web, iOS, and Android.

### Code Sharing vs Separation
- **Logic (95% Shared)**: Services, Store, API calls, and Guards are identical.
- **UI (Adaptive)**:
  - We use **Responsive Design** for minor differences.
  - For major differences, we use **Conditional Control Flow**:
    ```html
    @if (platform.isMobile()) { <app-mobile-nav /> } @else { <app-sidebar /> }
    ```
- **Native Features**:
  - Abstracted behind **Dependency Injection**.
  - Example: `CameraService` -> Uses `Navigator` on Web, `Capacitor Camera` on Mobile.
