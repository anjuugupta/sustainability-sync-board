# Architecture & Design Blueprint

## System Architecture

The system follows a simple 3-tier architecture:

1.  **Frontend (UI Layer)**: React application.
    -   Responsible for triggering the sync and displaying results.
    -   Communicates with the Backend via REST API.
2.  **Backend (Logic Layer)**: Node.js / Express.
    -   **Ingestion Service**: Reads raw data from simulated external sources (JSON files).
    -   **Normalization Engine**: Harmonizes data units and field names.
    -   **Storage Service**: Persists normalized records to SQLite.
3.  **Database (Data Layer)**: SQLite.
    -   Stores the unified sustainability records.

```mermaid
graph TD
    User[User] -->|Click Sync| UI[React Frontend]
    UI -->|POST /sync| API[Node.js Backend]
    
    subgraph "Backend Logic"
        API -->|Read| Sources[Mock Data Sources (JSON)]
        API -->|Normalize| Norm[Normalization Engine]
        Norm -->|Save| DB[(SQLite Database)]
    end
    
    UI -->|GET /metrics| API
    API -->|Query| DB
```

## Data Flow

1.  **Ingestion**: The backend reads 3 separate JSON files representing:
    -   ERP System (`co2_scope_1`)
    -   Supplier Portal (`direct_emission_tonnes`)
    -   IoT Sensor (`scope1_kg`)
2.  **Normalization**:
    -   The engine iterates through raw records.
    -   **Field Mapping**: Detects known keywords (`scope_1`, `direct_emission`, `scope1`) to map to a canonical `metric_name` ("Scope 1 Emissions").
    -   **Unit Conversion**: Detects units from field names or metadata.
        -   If `kg` is found, divide by 1000 to get `tonnes`.
        -   Default to `tonnes` if unspecified or explicitly `tonnes`.
3.  **Storage**: The normalized record is saved to the `sustainability_metrics` table.
4.  **Display**: The frontend fetches these records and displays them in a table.

## Normalization Logic (The "Puzzle" Solution)

We will use a rule-based approach:

1.  **Target Schema**: `{ metric: string, value: number, unit: "tonnes", source: string }`
2.  **Rules**:
    -   **Metric Detection**:
        -   `*scope_1*`, `*scope1*`, `*direct_emission*` -> `Scope 1 Emissions`
    -   **Unit Detection & Conversion**:
        -   If field name contains `_kg` or `kg`, `value = value / 1000`.
        -   Else, assume `tonnes`.

## Database Schema

**Table: `sustainability_metrics`**

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | INTEGER PK | Auto-increment ID |
| `metric_name` | TEXT | Canonical name (e.g., "Scope 1 Emissions") |
| `value` | REAL | Normalized value in Tonnes |
| `unit` | TEXT | Always "tonnes" |
| `source_system` | TEXT | Origin (e.g., "ERP", "IoT") |
| `original_value`| REAL | For audit trails |
| `synced_at` | DATETIME | Timestamp |

## Scalability & AI

-   **Scalability**: This pattern decouples ingestion from storage. We can add more "adapters" for new sources without changing the core schema.
-   **AI Integration**: An LLM could be used to generate the mapping rules dynamically by analyzing the column headers of new, unknown CSV files.
