# 🏙️ Santarém Digital

**An Interactive 3D Open-World Experience**

An interactive 3D representation of Santarém, Portugal, inspired by open-world video games such as Grand Theft Auto.

The goal is to recreate the city using real-world geographical data, allowing users to explore its streets, buildings, landmarks and surroundings through an immersive 3D web experience.

This project is also a personal learning journey, combining Software Engineering, Backend Development, Geographic Information Systems and Real-Time 3D Rendering.

Currently under active development.

## 🎯 Project Vision

Santarém Digital aims to transform the city of Santarém into an interactive digital environment.

Rather than creating a traditional 3D map, the objective is to develop an explorable world where users can freely navigate through the city, interact with their surroundings and eventually experience it through gameplay mechanics.

The project is inspired by GTA Lisbon, but aims to develop its own identity and explore additional technical concepts.

### Main Goals

- Recreate Santarém using real-world geographical data.
- Generate realistic 3D buildings, streets and terrain.
- Implement free exploration and third-person navigation.
- Introduce interactive vehicles and driving mechanics.
- Create an immersive environment with dynamic lighting and weather.
- Integrate geographical information and points of interest.
- Develop a scalable and maintainable software architecture.

## 🗺️ Planned Features

### 3D Environment

- 3D representation of Santarém.
- Real-world street network.
- Geographical building data.
- Terrain elevation.
- Recognizable landmarks and monuments.
- Vegetation and environmental assets.
- Optimized rendering and asset loading.

### Player & Gameplay

- Third-person character controller.
- Walking and running mechanics.
- Camera movement and rotation.
- Collision detection.
- Vehicle interaction.
- Entering and exiting vehicles.
- Driving mechanics.

### World Systems

- Dynamic day/night cycle.
- Weather system.
- Interactive points of interest.
- Navigation and map system.
- Location-based interactions.

### Backend & Application Features

- REST API.
- Geographic information management.
- Points of interest management.
- User authentication.
- User preferences.
- Exploration statistics.
- Mission and achievement system.

### Interface

- Main menu.
- Loading screen.
- In-game HUD.
- Interactive map.
- Vehicle information.
- Settings and graphics configuration.

## 🛠️ Technology Stack

The technology stack will evolve as the project develops.

### Frontend & 3D Rendering

- React
- TypeScript
- Three.js
- React Three Fiber
- Vite

### Backend

- Node.js
- Express.js
- REST API

### Database & Geographic Data

- PostgreSQL
- PostGIS
- OpenStreetMap
- Overture Maps

### Development & Infrastructure

- Git
- GitHub
- Docker
- GitHub Actions
- ESLint
- Prettier

Technologies listed above represent the intended stack and may change depending on architectural decisions.

## 🏗️ Software Engineering Objectives

Beyond the visual experience, one of the main purposes of this project is to apply Software Engineering principles in a practical environment.

The project will be developed with particular attention to software architecture, maintainability, scalability and code quality.

### Architecture & Design

- Modular architecture.
- Separation of concerns.
- SOLID principles.
- Clean Code practices.
- Design Patterns where appropriate.
- Architecture Decision Records (ADRs).
- UML documentation.
- Component-based development.

### Backend Engineering

- RESTful API design.
- Business logic separation.
- Repository Pattern.
- Data validation.
- Error handling.
- Authentication and authorization.
- Database modeling.
- Spatial queries using PostGIS.

### Database Engineering

- Relational database design.
- Entity Relationship Diagrams.
- Database normalization.
- Spatial data modeling.
- Geographical queries.
- Query optimization.

### Software Quality

- Unit testing.
- Integration testing.
- End-to-end testing.
- Static code analysis.
- Code formatting and linting.
- Documentation.
- Version control best practices.

### DevOps & Deployment

- Containerization with Docker.
- CI/CD pipelines.
- Automated testing.
- Environment configuration.
- Application deployment.
- Performance monitoring.

## 📍 Geographic Scope

The initial focus will be the city of Santarém, Portugal.

Special attention will be given to recognizable locations, including:

- Jardim das Portas do Sol.
- Sé de Santarém.
- Igreja da Graça.
- Praça Sá da Bandeira.
- Convento de São Francisco.
- Santarém's historic center.

The geographical representation will rely on available real-world data whenever possible.

The accuracy of buildings, roads and terrain will depend on the quality and availability of the underlying datasets.

## 🧩 Architecture

The project will progressively adopt a modular structure.

The intended architecture separates the rendering engine, gameplay systems, application interface, backend services and geographical data processing.

```text
santarem-digital/
│
├── frontend/
│   ├── components/
│   ├── scenes/
│   ├── player/
│   ├── vehicles/
│   ├── world/
│   └── ui/
│
├── backend/
│   └── .gitkeep
│
├── data/
│   ├── geographical/
│   └── processed/
│
├── documentation/
│   ├── architecture/
│   ├── diagrams/
│   └── adr/
│
├── infrastructure/
│
└── README.md
```

This structure is a conceptual starting point and will be adapted to the actual implementation.

## 📅 Development Roadmap

The project will be developed incrementally, with regular development sessions and continuous improvements.

### Phase 1 — Initial Environment

- Project initialization.
- Development environment configuration.
- Initial 3D scene.
- Camera and navigation.
- First geographical data integration.

### Phase 2 — City Reconstruction

- Import geographical data.
- Generate roads and buildings.
- Implement terrain.
- Improve visual fidelity.
- Optimize rendering performance.

### Phase 3 — Gameplay

- Player controller.
- Third-person camera.
- Collision system.
- Vehicle implementation.
- Driving mechanics.

### Phase 4 — Backend & Data Management

- Backend architecture.
- Database integration.
- REST API.
- Geographic information services.
- Points of interest management.

### Phase 5 — Advanced Features

- Dynamic weather.
- Day/night cycle.
- Interactive locations.
- Mission system.
- User profiles and statistics.

### Phase 6 — Quality & Deployment

- Automated testing.
- Performance optimization.
- Docker configuration.
- CI/CD pipeline.
- Production deployment.
- Technical documentation.

## 📚 Learning Objectives

This project is also an opportunity to explore technologies and concepts outside my current comfort zone.

As a final-year Computer Engineering student, I want to use this project to consolidate existing knowledge while developing new skills.

The main learning areas include:

- Frontend development with React and TypeScript.
- Real-time 3D rendering with Three.js.
- Game development fundamentals.
- Geographic Information Systems (GIS).
- Spatial databases with PostGIS.
- Backend architecture and API development.
- Software architecture and design patterns.
- Performance optimization.
- DevOps and deployment.

The goal is not simply to make the application work, but to understand the technical decisions behind it.

## 📖 Development Philosophy

This is a long-term personal project.

Instead of trying to implement everything at once, development will happen incrementally.

Each development session should contribute to at least one of the following:

- Implementing a new feature.
- Improving existing functionality.
- Refactoring code.
- Learning a new technology.
- Improving architecture.
- Writing technical documentation.
- Fixing bugs or improving performance.

The focus is on continuous learning, experimentation and building something meaningful.

## 🚀 Getting Started

Install Node.js 22.12 or newer with npm. From the repository root, run

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173) in a browser with WebGL 2 support. Select a neighbourhood, school or landmark from **Vista**. Drag to orbit, right-drag to pan and scroll or pinch to zoom. Nearby street names appear at close range.

The city model covers the 2021 census localities of Santarém, Ribeira de Santarém, São Domingos and Vale de Estacas, plus the Ponte Dom Luís I crossing. The **Escolas** group includes Escola Secundária Doutor Ginestal Machado, Escola Básica do 1º Ciclo de São Domingos and Escola Secundária de Sá da Bandeira.

The scene contains 3,806 modelled construction volumes and 1,758 source road segments. Adjacent houses can share a footprint. The 2025 orthophotos supply ground and roof imagery. Heights use available mapping tags and estimates, including approximate shadow lengths. Façades, vegetation and bridge details are illustrative. All map assets ship with the frontend. The renderer requests higher-resolution local image tiles near the camera.

From `frontend/`, run `npm run typecheck` to check TypeScript, `npm run build` for the production bundle, and `npm run preview` to serve that bundle locally.

## 📸 Screenshots & Demonstrations

Screenshots, gameplay recordings and development progress will be added here as the project evolves.

## 🙌 Inspiration & Data Sources

This project is inspired by:

- GTA Lisbon — Sete Colinas

The current prototype uses DGT orthophotos and LiDAR construction outlines, INE census boundaries, Copernicus GLO-30 relief, Microsoft building footprints and OpenStreetMap geography. Source editions, modifications and licences are listed in the [map credits](frontend/public/map/credits.txt).

## 👨‍💻 Author

Developed as a personal project by a final-year Computer Engineering student.

- Project: Santarém Digital
- Status: In Development
- Location: Santarém, Portugal

Built with curiosity, engineering and a little ambition to bring Santarém into a digital world.
