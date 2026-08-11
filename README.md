# ☕ Full-Stack Cafe Management Microservices Ecosystem

A completely decoupled, distributed full-stack enterprise administration application engineered using **React**, **Spring Boot**, and **MySQL**. The ecosystem tracks real-time business telemetry metrics, declarative inter-service data dependencies, and transactional order fulfillment pipelines.

## 🛠️ System Architecture & Port Mapping
- **React Frontend Application (`Port 3000`)**: Renders an interactive, premium coffee-house styled layout. Leverages background short-polling lifecycle loops running continuously every 5 seconds to synchronize metrics grids without full-browser reloads.
- **Menu Catalog Microservice (`Port 8085`)**: Manages isolated structural schemas for cafe product entries, individual unit pricing configurations, stock categories, and relational item states inside its own standalone MySQL repository.
- **Order Tracking Engine (`Port 8086`)**: Leverages an integrated **Spring Cloud OpenFeign** declarative web client. When transactions are posted, it communicates seamlessly over network ports to look up active prices live mid-flight from Port 8085 before executing total invoice formulas.

## 🎯 Production-Grade Accomplishments & Problem Solving
1. **Fault Isolation Boundaries**: Completely isolated service-to-database scopes ensuring that if the menu manager crashes or undergoes system server maintenance, the checkout queue tracker engine remains active and operational.
2. **Data Integrity Persistence**: Utilizes Spring Data JPA's `.save()` engine to automatically verify object Primary Key IDs—routing requests dynamically between an **SQL INSERT** (for brand new orders) and an **SQL UPDATE** (when markers move from `PENDING` to `COMPLETED`).
3. **CORS Security Handshake**: Resolved browser security blocks by introducing explicit access-control maps using the `@CrossOrigin` controller configuration annotation.
4. **Clean Abstraction Containers**: Managed inter-service JSON serialization models cleanly by decoupling core data entities through customized **Data Transfer Objects (`ProductDTO`)**.
