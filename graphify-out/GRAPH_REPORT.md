# Graph Report - dr-house  (2026-12-08)

## Corpus Check
- 229 files · ~32,650 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1404 nodes · 2846 edges · 114 communities (61 shown, 53 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 199 edges (avg confidence: 0.85)
- Token cost: 900 input · 800 output

## Community Hubs (Navigation)
- Backend Repositories
- Shared DTOs
- Backend Repositories
- Backend DB Schema
- Shared Use Cases
- Backend Repositories
- Shared Domain Entities
- Backend Repositories
- Mobile Routes
- Shared Use Cases
- Backend Repositories
- Shared Domain Events
- Backend Repositories
- Shared Use Cases
- Desktop Package Config
- Shared Use Cases
- Workspace Manifests
- Mobile Shared Library
- Backend Ports
- Mobile UI Components
- Mobile UI Components
- TypeScript Config
- Shared Domain Core
- Desktop Tauri Config
- Mobile Tauri Config
- Mobile Routes
- Backend TypeScript Config
- Mobile Package Config
- Mobile Package Config
- Mobile Routes
- Backend Package Scripts
- Mobile UI Components
- Mobile Routes
- Backend Package Scripts
- Backend Package Scripts
- Desktop TypeScript Config
- Mobile UI Components
- Mobile Routes
- Mobile TypeScript Config
- Backend Task Backlog
- Monorepo Redesign Spec
- Monorepo Redesign Plan
- Desktop Routes
- Mobile UI Components
- Mobile UI Components
- Monorepo Redesign Plan
- Backend Documentation
- Backend Task Backlog
- Shared Package Manifest
- Desktop Svelte Config
- Mobile Package Config
- Mobile Health Ad Banners
- Mobile Health Ad Banners
- Agent Tool Config
- Shared Domain Core
- Shared Domain Core
- Shared Domain Core
- Mobile App Shell
- Desktop Tauri Config
- Mobile Tauri Config
- Mobile Health Ad Banners
- Mobile Health Ad Banners
- Shared Domain Core
- Mobile Package Config
- Shared Domain Core
- Shared Domain Core
- Shared Domain Core
- Shared Domain Core
- Shared Domain Core
- Shared Domain Core
- Backend Task Backlog
- Mobile Health Ad Banners
- Project Documentation
- Apps Mobile Src App
- Shared Domain Entities
- Readme Create Error Response
- Backend Config & Validation
- Desktop Routes
- Mobile Shared Library
- Mobile Routes
- Desktop Tauri Config
- Mobile Tauri Config
- Readme Document
- Readme Tauri Dev Port

## God Nodes (most connected - your core abstractions)
1. `PaginationParams` - 70 edges
2. `PaginatedResult` - 69 edges
3. `HttpStatusCode` - 35 edges
4. `createErrorResponse()` - 29 edges
5. `Utilisateur` - 28 edges
6. `createSuccessResponse()` - 27 edges
7. `RendezVous` - 23 edges
8. `RappelPrise` - 22 edges
9. `hono` - 21 edges
10. `compilerOptions` - 20 edges

## Surprising Connections (you probably didn't know these)
- `packages/shared (shared types reserve)` --semantically_similar_to--> `packages/shared package (dr-house-shared)`  [INFERRED] [semantically similar]
  README.md → docs/superpowers/plans/2026-12-08-monorepo-structure-redesign.md
- `saafara-diab-backend service` --semantically_similar_to--> `Saafara Diab (backend service name)`  [INFERRED] [semantically similar]
  apps/backend/README.md → README.md
- `IAuthPort (hashing, JWT token)` --conceptually_related_to--> `better-auth 1.7`  [AMBIGUOUS]
  apps/backend/TODO.md → README.md
- `HTTP API routes (auth, patients, médecins, rendez-vous, etc.)` --semantically_similar_to--> `Main HTTP endpoints (/health, /user, /patient, /medecin, /rdv, etc.)`  [INFERRED] [semantically similar]
  apps/backend/TODO.md → README.md
- `Backend dev scripts (dev, build, start, typecheck)` --semantically_similar_to--> `Backend scripts (dev, build, start, typecheck, db:*)`  [INFERRED] [semantically similar]
  apps/backend/README.md → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Three applications sharing one monorepo** — readme_dr_house, readme_workspace_backend, readme_workspace_mobile, readme_workspace_desktop [EXTRACTED 1.00]
- **Layered DDD backend architecture** — readme_ddd_layered_architecture, readme_domaine, readme_application, readme_infrastructure [EXTRACTED 1.00]
- **Approaches considered for the monorepo redesign** — docs_superpowers_specs_2026_12_08_monorepo_structure_redesign_intent_why, docs_superpowers_specs_2026_12_08_monorepo_structure_redesign_option_a_full_extraction, docs_superpowers_specs_2026_12_08_monorepo_structure_redesign_option_b_shared_reexports, docs_superpowers_specs_2026_12_08_monorepo_structure_redesign_option_c_hybrid [EXTRACTED 1.00]

## Communities (114 total, 53 thin omitted)

### Community 0 - "Backend Repositories"
Cohesion: 0.06
Nodes (24): client, Database, db, createPharmacieRoutes(), OrdonnanceRepository, toDomain(), PharmacieRepository, toDomain() (+16 more)

### Community 1 - "Shared DTOs"
Cohesion: 0.06
Nodes (43): app, auth, Auth, account, session, user, verification, AuthVariables (+35 more)

### Community 2 - "Backend Repositories"
Cohesion: 0.07
Nodes (18): authMiddleware(), createMedecinRoutes(), MedecinRepository, toDomain(), toDomain(), UtilisateurRepository, MedecinUseCases, LoginRequest (+10 more)

### Community 3 - "Backend DB Schema"
Cohesion: 0.10
Nodes (35): consultations, messages, room, dossiersMedicaux, groupeSanguinEnum, modePaiementEnum, sexeEnum, statutPaiementEnum (+27 more)

### Community 4 - "Shared Use Cases"
Cohesion: 0.11
Nodes (15): createRendezVousRoutes(), RendezVousRepository, toDomain(), RendezVousUseCases, CreateRendezVousRequest, RendezVousResponse, UpdateRendezVousRequest, StatutRendezVous (+7 more)

### Community 5 - "Backend Repositories"
Cohesion: 0.12
Nodes (9): createRappelRoutes(), RappelPriseRepository, toDomain(), RappelUseCases, CreateRappelRequest, RappelResponse, RappelPrise, IRappelPriseRepository (+1 more)

### Community 6 - "Shared Domain Entities"
Cohesion: 0.09
Nodes (22): createPatientRoutes(), PatientRepository, toDomain(), PatientUseCases, CreatePatientRequest, PatientResponse, UpdatePatientRequest, GroupeSanguin (+14 more)

### Community 7 - "Backend Repositories"
Cohesion: 0.10
Nodes (19): createPaiementRoutes(), PaiementRepository, toDomain(), PaiementUseCases, CreatePaiementRequest, PaiementResponse, UpdatePaiementRequest, ModePaiement (+11 more)

### Community 8 - "Mobile Routes"
Cohesion: 0.08
Nodes (25): { label, Icon, onclick }, Props, Action, ActionKey, ACTIONS, { onSelect }, { children, onclick, className, chevron = true, ...props }, done (+17 more)

### Community 9 - "Shared Use Cases"
Cohesion: 0.16
Nodes (9): createDossierMedicalRoutes(), DossierMedicalRepository, toDomain(), DossierMedicalUseCases, CreateDossierMedicalRequest, DossierMedicalResponse, UpdateDossierMedicalRequest, DossierMedical (+1 more)

### Community 10 - "Backend Repositories"
Cohesion: 0.15
Nodes (9): createExamenRoutes(), ExamenRepository, toDomain(), ExamenUseCases, CreateExamenRequest, ExamenResponse, UpdateExamenRequest, Examen (+1 more)

### Community 11 - "Shared Domain Events"
Cohesion: 0.11
Nodes (12): ConsultationTermineeEvent, DomainEvent, IEventBus, OrdonnanceCreeeEvent, PaiementEchoueEvent, PaiementRecuEvent, RappelPrisePlanifieEvent, RappelPrisePrisEvent (+4 more)

### Community 12 - "Backend Repositories"
Cohesion: 0.16
Nodes (9): createConsultationRoutes(), ConsultationRepository, toDomain(), ConsultationUseCases, ConsultationResponse, CreateConsultationRequest, UpdateConsultationRequest, Consultation (+1 more)

### Community 13 - "Shared Use Cases"
Cohesion: 0.16
Nodes (8): createMedicamentRoutes(), MedicamentRepository, MedicamentUseCases, CreateMedicamentRequest, MedicamentResponse, UpdateMedicamentRequest, Medicament, IMedicamentRepository

### Community 14 - "Desktop Package Config"
Cohesion: 0.08
Nodes (27): dependencies, @tauri-apps/api@^2, @tauri-apps/plugin-opener@^2, description, devDependencies, svelte@^5.56.3, svelte-check@^4.6.0, @sveltejs/adapter-static@^3.0.10 (+19 more)

### Community 15 - "Shared Use Cases"
Cohesion: 0.17
Nodes (9): createHopitalRoutes(), HopitalRepository, toDomain(), HopitalUseCases, CreateHopitalRequest, HopitalResponse, UpdateHopitalRequest, Hopital (+1 more)

### Community 16 - "Workspace Manifests"
Cohesion: 0.08
Nodes (26): dependencies, clsx@^2.1.1, tailwind-merge@^3.7.3, devDependencies, cpy-cli@^5.0.0, cross-env@^7.0.3, name, peerDependencies (+18 more)

### Community 17 - "Mobile Shared Library"
Cohesion: 0.10
Nodes (12): ChatStore, chatStore, Discussion, Message, currentDiscussion, decalageHaut, hauteurVisible, initiale (+4 more)

### Community 18 - "Backend Ports"
Cohesion: 0.10
Nodes (4): NotificationPort, StoragePort, INotificationPort, IStoragePort

### Community 19 - "Mobile UI Components"
Cohesion: 0.12
Nodes (17): closingViaPopstate, currentHeight, dragJustEnded, dragOffset, finishDrag(), handleDragEnd(), handleDragMove(), handleDragStart() (+9 more)

### Community 20 - "Mobile UI Components"
Cohesion: 0.11
Nodes (13): active, Item, ITEMS, closingViaPopstate, dragJustEnded, dragOffset, handleDragEnd(), handleDragMove() (+5 more)

### Community 21 - "TypeScript Config"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, allowJs, jsx, lib, module, moduleDetection, moduleResolution (+12 more)

### Community 22 - "Shared Domain Core"
Cohesion: 0.18
Nodes (10): lireCorpsJson(), lireDate(), lireHeure(), lireTexteOptionnel(), lireUuid(), AccesInterditError, AppError, ConflitError (+2 more)

### Community 23 - "Desktop Tauri Config"
Cohesion: 0.11
Nodes (17): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+9 more)

### Community 24 - "Mobile Tauri Config"
Cohesion: 0.11
Nodes (17): app, security, windows, build, beforeBuildCommand, beforeDevCommand, devUrl, frontendDist (+9 more)

### Community 25 - "Mobile Routes"
Cohesion: 0.12
Nodes (11): Props, rings, Stat, stats, {
		steps = 0,
		maxSteps = 10000,
		calories = 0,
		maxCalories = 500,
		distance = 0,
		maxDistance = 8,
		size = 200,
		strokeWidth = 12,
		gap = 6
	}, { close }, initiales, menu (+3 more)

### Community 26 - "Backend TypeScript Config"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, lib, module, moduleResolution (+7 more)

### Community 27 - "Mobile Package Config"
Cohesion: 0.13
Nodes (14): browserslist, description, daisyui@^5.7.50, @humanspeak/svelte-motion@^2.0.1, layerchart@^2.8.1, vite@^7.0.0, vite, name (+6 more)

### Community 28 - "Mobile Package Config"
Cohesion: 0.13
Nodes (15): devDependencies, cross-env@^7.0.3, lucide-svelte@^1.0.1, svelte@^5.57.2, svelte-check@^4.0.0, @sveltejs/adapter-static@^3.0.10, @sveltejs/kit@^2.70.3, @sveltejs/vite-plugin-svelte@^7.3.1 (+7 more)

### Community 29 - "Mobile Routes"
Cohesion: 0.18
Nodes (5): {
		children,
		class: className = '',
		style = '',
		reveal = false,
		delay = 0
	}, {
		open = false,
		title = '',
		children,
		onClose,
		class: className = '',
		closeOnBackdrop = true,
		closeOnEscape = true
	}, { children }, dark, headerHeight

### Community 30 - "Backend Package Scripts"
Cohesion: 0.15
Nodes (13): scripts, build, db:check, db:drop, db:generate, db:migrate, db:push, db:seed (+5 more)

### Community 31 - "Mobile UI Components"
Cohesion: 0.18
Nodes (10): DEFAULT_SLIDES, Drag, drag, dragging, onPointerEnd(), onPointerMove(), releaseCapture(), shift (+2 more)

### Community 32 - "Mobile Routes"
Cohesion: 0.15
Nodes (6): daily, Row, rows, showBlurredPage, showBottomSheet, showModal

### Community 33 - "Backend Package Scripts"
Cohesion: 0.20
Nodes (10): devDependencies, drizzle-kit@^0.31.11, @types/bun@latest, typescript@^5.0.0, name, private, type, version (+2 more)

### Community 34 - "Backend Package Scripts"
Cohesion: 0.17
Nodes (12): dependencies, better-auth@^1.7.6, @better-auth/drizzle-adapter@^1.7.6, dr-house-shared@workspace:*, drizzle-orm@^0.45.3, hono@^4.13.10, postgres@^3.4.9, dependencies (+4 more)

### Community 35 - "Desktop TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, moduleResolution, resolveJsonModule, skipLibCheck (+3 more)

### Community 36 - "Mobile UI Components"
Cohesion: 0.17
Nodes (8): currentDiscussion, decalageHaut, hauteurVisible, initiale, newMessageText, nombreMessages, { slugId, inSheet = false }, zone

### Community 37 - "Mobile Routes"
Cohesion: 0.17
Nodes (6): raccourcis, rubriques, sheetxFlag, sheetxRoute, sheetyFlag, sheetyRoute

### Community 38 - "Mobile TypeScript Config"
Cohesion: 0.17
Nodes (11): compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, moduleResolution, resolveJsonModule, skipLibCheck (+3 more)

### Community 39 - "Backend Task Backlog"
Cohesion: 0.20
Nodes (11): DevOps (Dockerfile, docker-compose, CI/CD, .env.example), Saafara Diab Backend task list (TODO.md), Drizzle schema (14 tables, 5 enums, relations), IAuthPort (hashing, JWT token), INotificationPort (SMS, email), IStoragePort (file upload/download), Middleware & Sécurité (JWT auth, role authorization, validation, error handling), Ports (IAuthPort, INotificationPort, IStoragePort) (+3 more)

### Community 40 - "Monorepo Redesign Spec"
Cohesion: 0.22
Nodes (6): Global constraints (workspaces, fresh package, network blocked, git metadata, strict TS), Spec constraints (Tauri unaffected, migrations untouched, network blocked, git metadata protected), Proposed implementation order, Update root package.json workspaces, Monorepo structure redesign spec, What's left for the builder

### Community 41 - "Monorepo Redesign Plan"
Cohesion: 0.24
Nodes (10): Bun 1.4 (workspaces, single lockfile), design (maquettes & assets reserve), Dr House medical tracking platform, Floating glassmorphism tab bar, Navbar.svelte animated tab bar, packages/shared (shared types reserve), SvelteKit 2 / Svelte 5 (runes), Tauri 2 (+2 more)

### Community 42 - "Desktop Routes"
Cohesion: 0.22
Nodes (4): greetMsg, name, greetMsg, name

### Community 43 - "Mobile UI Components"
Cohesion: 0.20
Nodes (6): affichees, chatFlag, chatTitle, currentDiscussion, filtre, slugId

### Community 44 - "Mobile UI Components"
Cohesion: 0.22
Nodes (7): bottomPaddingClass, heightClass, maxWidthClasses, paddingClasses, pageWidth, Props, {
		title,
		maxWidth = 'md',
		padding = 'md',
		bottomNav = true,
		fullHeight = false,
		class: className = '',
		children
	}

### Community 45 - "Monorepo Redesign Plan"
Cohesion: 0.25
Nodes (6): apps/ workspace (apps/*), 11 implementation tasks (apps/, shared skeleton, copy, rewire, delete, package.json, bun install, commit), Monorepo structure redesign plan, Review focus: import breakage, symlinks, stale deps, typecheck, schema path, TypeScript strict mode, Workspace symlinks / bun install regeneration

### Community 46 - "Backend Documentation"
Cohesion: 0.32
Nodes (8): Backend README (saafara-diab-backend), saafara-diab-backend service, Backend dev scripts (dev, build, start, typecheck), Backend scripts (dev, build, start, typecheck, db:*), better-auth 1.7, Hono 4, Saafara Diab (backend service name), backend workspace (dr-house-backend)

### Community 47 - "Backend Task Backlog"
Cohesion: 0.32
Nodes (5): 13 PostgreSQL repositories, packages/shared package (dr-house-shared), application layer (cas d'utilisation, DTO, ports), domaine (business core), infrastructure layer

### Community 48 - "Shared Package Manifest"
Cohesion: 0.25
Nodes (7): exports, ./application/*, ./domaine/*, name, private, type, version

### Community 51 - "Mobile Health Ad Banners"
Cohesion: 0.48
Nodes (7): Routine checklist with three completed task indicators and text placeholders, Green gradient promotional card design with decorative circles, Health routine (Votre routine santé), Nutrition, Votre routine santé advertising banner (SVG image), Sport, Treatment (traitement)

### Community 52 - "Mobile Health Ad Banners"
Cohesion: 0.48
Nodes (7): Heading text "Téléconsultation", Indigo-to-violet gradient background with translucent decorative circles, Remote medical consultation / telemedicine service concept, Smartphone illustration with dark screen on right side of banner, Tagline text "Un médecin, où que vous soyez." (A doctor, wherever you are), Téléconsultation advertisement banner (SVG, 780x380), Video-call interface inside the smartphone (avatar and call-control shapes)

### Community 53 - "Agent Tool Config"
Cohesion: 0.29
Nodes (6): mcp, shadcn, $schema, command, enabled, type

### Community 57 - "Mobile App Shell"
Cohesion: 0.33
Nodes (6): Desktop SvelteKit app.html shell, Mobile SvelteKit app.html shell, SvelteKit %sveltekit.head% / %sveltekit.body% placeholders, Pre-paint theme initialization script (dr-house-theme), Mobile viewport meta (user-scalable=no, viewport-fit=cover), daisyUI light/dark theme persisted in localStorage

### Community 58 - "Desktop Tauri Config"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 59 - "Mobile Tauri Config"
Cohesion: 0.33
Nodes (5): description, identifier, permissions, $schema, windows

### Community 60 - "Mobile Health Ad Banners"
Cohesion: 0.53
Nodes (6): White blood-drop / location-pin shaped marker, Suivez votre glycémie (Track your blood sugar), Des relevés clairs, chaque jour (Clear readings every day), White zigzag line chart representing glucose readings over time, Glycémie advertisement banner (pub-glycemie.svg), Green gradient background with translucent decorative circles

### Community 61 - "Mobile Health Ad Banners"
Cohesion: 0.60
Nodes (6): Mangez équilibré — nutrition advertisement banner SVG, Balanced eating / healthy nutrition concept (Mangez équilibré), Stylized white fruit/vegetable with leaf illustration on right side, Dark-green to lime-green diagonal gradient background with faint decorative circles, French headline text 'Mangez équilibré' (Eat balanced), French subtitle text 'Des repas simples et variés.' (Simple and varied meals)

### Community 63 - "Mobile Package Config"
Cohesion: 0.40
Nodes (5): scripts, build, dev, preview, tauri

### Community 70 - "Backend Task Backlog"
Cohesion: 0.50
Nodes (4): Auth routes (POST /auth/login, POST /auth/register), Rappels routes (POST /rappels, PATCH /rappels/:id/pris, GET /rappels/patient/:id), HTTP API routes (auth, patients, médecins, rendez-vous, etc.), Main HTTP endpoints (/health, /user, /patient, /medecin, /rdv, etc.)

### Community 71 - "Mobile Health Ad Banners"
Cohesion: 0.83
Nodes (4): Activity advertisement banner (pub-activite.svg), White bar-chart / activity-bars graphic on right side, Bougez chaque jour / 30 minutes suffisent - French daily-movement call to action, Teal-to-turquoise linear gradient background with translucent circles

### Community 72 - "Project Documentation"
Cohesion: 1.00
Nodes (3): Desktop README (Tauri + SvelteKit + TypeScript template), Mobile README (Tauri + SvelteKit + TypeScript template), Recommended IDE setup (VS Code + Svelte + Tauri + rust-analyzer)

## Ambiguous Edges - Review These
- `backend workspace (dr-house-backend)` → `saafara-diab-backend service`  [AMBIGUOUS]
  README.md · relation: conceptually_related_to
- `better-auth 1.7` → `IAuthPort (hashing, JWT token)`  [AMBIGUOUS]
  apps/backend/TODO.md · relation: conceptually_related_to
- `Global constraints (workspaces, fresh package, network blocked, git metadata, strict TS)` → `Update root package.json workspaces`  [AMBIGUOUS]
  docs/superpowers/specs/2026-12-08-monorepo-structure-redesign.md · relation: conceptually_related_to

## Knowledge Gaps
- **71 isolated node(s):** `dr-house`, `dr-house`, `OK`, `CREATED`, `ACCEPTED` (+66 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 571 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `hono` connect `Shared DTOs` to `Backend Package Scripts`, `Backend Package Scripts`, `Backend Repositories`, `Backend Repositories`, `Shared Domain Core`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `dr-house`, `dr-house`, `OK` to the rest of the system?**
  _71 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Backend Repositories` be split into smaller, more focused modules?**
  _Cohesion score 0.05546776232616941 - nodes in this community are weakly interconnected._
- **Why does `dr-house-shared` connect `Backend Package Scripts` to `Backend Package Scripts`, `Mobile Package Config`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **Should `Shared DTOs` be split into smaller, more focused modules?**
  _Cohesion score 0.0609009009009009 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `backend workspace (dr-house-backend)` and `saafara-diab-backend service`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `better-auth 1.7` and `IAuthPort (hashing, JWT token)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._