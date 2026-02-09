# Requirements — Hollywood Transit Web Application

## 1. Purpose
This document defines the functional and non-functional requirements for the Hollywood Transit Web Application. The system displays real-time micro-transit vehicle locations and related tracking information using GPS feeds integrated with a GIS portal.

## 2. Scope
The system will:
- Ingest live GPS/vehicle data from one or more providers (e.g., micro-transit vendors).
- Process and store location updates.
- Display vehicles on an interactive web map.
- Support geo-fencing and breadcrumb/history tracking.
- Provide role-based access for authorized users (as required by the course/project).

Out of scope (for this version):
- Mobile native apps (iOS/Android) unless explicitly required.
- Payment processing.
- Dispatching/routing optimization (unless required).

## 3. Stakeholders
- **Primary users:** City staff / transit operations team
- **Secondary users:** Project team members / instructors
- **Data providers:** Micro-transit vendor APIs/feeds
- **System admins:** Team members responsible for deployment and access control

## 4. Definitions
- **GPS feed:** Stream or API providing vehicle location updates.
- **Breadcrumbs:** Stored historical location points for a vehicle over time.
- **Geo-fence:** A polygon/area used to detect when a vehicle enters/exits zones.
- **GIS Portal:** Mapping platform used to visualize geospatial data.

## 5. Assumptions
- Vendor GPS data is available and accessible (API keys, endpoints, documentation).
- Update frequency is sufficient for near real-time display.
- Users have modern browsers and stable internet.
- Circuit will provide API documentation including field names, data types, units, update frequency, and timestamps.

## 6. Constraints
- Must be completed by **April 22**.
- Must use GitHub with team collaboration workflow (branches + PRs).
- Must follow course requirements for documentation and demo.

---

# 7. Functional Requirements (FR)

## 7.1 Authentication & Authorization
**FR-001** The system shall allow users to sign in.  
**FR-002** The system shall restrict access to features based on user role (e.g., Admin, Operator, Viewer).  
**FR-003** The system shall allow an Admin to create, disable, and manage user accounts.

## 7.2 Vehicle Data Ingestion
**FR-010** The system shall ingest vehicle location updates from at least one vendor data source.  
**FR-011** The system shall validate each location update (timestamp, coordinates, vehicle ID).  
**FR-012** The system shall handle missing/invalid updates without crashing.    
  **FR-013** The system shall support ingestion of Circuit GPS metadata fields beyond latitude/longitude when available 
  **FR-014** The system shall store support raw vendor payloads to support future analytics without requiring backfill 

## 7.3 Real-Time Map Display
**FR-020** The system shall display vehicle locations on an interactive web map.  
**FR-021** The system shall refresh vehicle locations at a configurable interval (e.g., every 5–15 seconds).  
**FR-022** The system shall allow users to click a vehicle marker to view details (ID, last update time, status if available).

## 7.4 Breadcrumb / History Tracking
**FR-030** The system shall store vehicle location history (breadcrumbs) for a configurable time window (e.g., last 24 hours).  
**FR-031** The system shall allow users to view a vehicle’s route/history on the map for a selected time range.

## 7.5 Geo-fencing
**FR-040** The system shall support creating and storing geo-fences as polygons.  
**FR-041** The system shall detect when a vehicle enters or exits a geo-fence.  
**FR-042** The system shall display geo-fences on the map.
**FR-043** The system shall support passive geo-fence monitoring by logging entry/exit events and violations for later review. 
**FR-044** The system shall support configurable alert thresholds/buffer for geo-fence violations.

## 7.6 Search & Filtering
**FR-050** The system shall allow filtering vehicles by provider/vendor.  
**FR-051** The system shall allow searching vehicles by ID/name.

## 7.7 Logging & Observability (Basics)
**FR-060** The system shall log ingestion errors and API failures.  
**FR-061** The system shall provide a basic health endpoint (e.g., `/health`) indicating service status.

---

# 8. Non-Functional Requirements (NFR)    

## 8.1 Performance
**NFR-001** The system shall display updated vehicle locations within **30 seconds** of receiving vendor data.  
**NFR-002** The system shall support at least **50 concurrent users** (adjust as needed).

## 8.2 Reliability & Availability
**NFR-010** The system shall recover gracefully from vendor API downtime (retry/backoff).  
**NFR-011** The system shall not lose stored breadcrumb data due to single ingestion failures.
**NFR-012** The system shall preserve timestamps in UTC and record ingestion time separately to support auditing and data quality analysis.

## 8.3 Security
**NFR-020** The system shall not store secrets (API keys, passwords) in the repository.  
**NFR-021** The system shall use environment variables for secrets and configuration.
**NFR-022** The system shall avoid storing vendor credentials or API keys in the repository; secrets must be managed via environment variables.

## 8.4 Usability
**NFR-030** The UI shall be usable on modern desktop browsers (Chrome/Edge/Safari).  
**NFR-031** The UI shall provide clear status messaging when data is unavailable.

## 8.5 Maintainability
**NFR-040** The codebase shall follow a consistent folder structure (`frontend/`, `backend/`, `docs/`).  
**NFR-041** The team shall use Pull Requests and code reviews for merges to `main`.

---

# 9. User Stories (Optional but Recommended)
- **US-001** As an Operator, I want to see live vehicle locations so that I can monitor service coverage.
- **US-002** As an Operator, I want to view a vehicle’s route history so that I can investigate delays.
- **US-003** As an Admin, I want to manage user access so that only authorized users can view sensitive data.
- **US-004** As an Operator, I want to see geo-fences so that I can verify vehicles are staying within service zones.

---

# 10. Acceptance Criteria (Examples)
- Vehicles appear on the map with updated positions from the vendor feed.
- Clicking a vehicle shows details (ID + last update timestamp).
- Breadcrumb history can be displayed for a selected vehicle.
- Geo-fence entry/exit events are detected and shown/logged.
- Main branch is protected and changes merge via Pull Request.




