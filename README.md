# DeltaGrid

## Autonomous Self-Healing Cloud Infrastructure Platform

DeltaGrid is an enterprise-grade, cloud-native platform designed to continuously monitor distributed services, detect failures, predict anomalies, and autonomously perform recovery actions. With a modern dashboard and robust backend, DeltaGrid helps maintain high availability and minimize downtime.

## 🚀 Key Features

### DeltaWatch (Monitoring Engine)
- Real-time CPU, memory, disk, and network monitoring
- Service uptime tracking and health checks
- Prometheus integration
- Node Exporter support

### DeltaHeal (Recovery Engine)
- Automatic detection of unhealthy containers
- Auto-restart of failed services
- Deployment rollbacks
- Horizontal pod auto-scaling
- Kubernetes API integration

### DeltaPulse (Alert System)
- Multi-channel alerts (Email, Slack, Discord, Telegram)
- Severity-based alerting
- Escalation policies

### DeltaVision (Dashboard)
- Modern, dark-themed UI
- Real-time metrics visualization
- Service status monitoring
- Incident timeline view
- Recovery history tracking
- Cluster overview
- Interactive charts with Recharts

### DeltaTrace (Distributed Tracing)
- Request tracing across services
- Dependency graph visualization
- Root cause analysis
- OpenTelemetry & Jaeger integration

### DeltaMind (AI Prediction Engine)
- Anomaly detection
- Failure prediction
- Resource usage forecasting
- Preventive action recommendations

### DeltaStream (Event Bus)
- Kafka event streaming
- Event logging
- Recovery workflow orchestration
- Service-to-service communication

### Additional Features
- User authentication with JWT
- Role-Based Access Control (RBAC)
- Audit logging
- Multi-cluster support
- Chaos Engineering mode
- Kubernetes visualization
- AI-generated incident reports

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Shadcn UI** - Beautiful, accessible components
- **Recharts** - Data visualization
- **Lucide React** - Beautiful icons

### Backend
- **Fastify** - High-performance web framework
- **TypeScript** - Type-safe development
- **Prisma ORM** - Database toolkit
- **JWT** - Authentication

### Infrastructure
- **MySQL** - Relational database
- **Redis** - In-memory cache
- **Kafka** - Event streaming
- **Docker & Docker Compose** - Containerization
- **Kubernetes** - Orchestration

## 📦 Installation

### Prerequisites
- **Node.js 22+** - JavaScript runtime
- **npm or yarn** - Package manager
- **Docker & Docker Compose** - Containerization

### Quick Start

1. **Clone or navigate to the project:**
   ```bash
   cd "Delta Grid"
   ```

2. **Start the infrastructure (PostgreSQL & Redis):**
   ```bash
   npm run docker:up
   ```

3. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

4. **Set up the database:**
   ```bash
   npm run db:setup
   ```

5. **Start the development servers:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start both frontend & backend in dev mode |
| `npm run dev:frontend` | Start only frontend dev server |
| `npm run dev:backend` | Start only backend dev server |
| `npm run install:all` | Install dependencies for all packages |
| `npm run build` | Build both frontend & backend |
| `npm run db:setup` | Set up and seed the database |
| `npm run db:reset` | Reset and re-seed the database |
| `npm run docker:up` | Start Docker containers |
| `npm run docker:down` | Stop Docker containers |
| `npm run docker:logs` | Show Docker container logs |

## 📊 Dashboard Pages

- **Overview** - System health and performance metrics
- **Services** - Manage and monitor all services
- **Metrics** - Detailed system metrics and charts
- **Incidents** - Track and manage system incidents
- **Alerts** - System alerts and notifications
- **Recovery** - History of recovery actions
- **AI Insights** - Predictive analytics and recommendations
- **Audit Logs** - Complete audit trail
- **Settings** - Configuration and preferences

## 🔐 Default Credentials

For testing purposes, use these demo credentials:
- **Email:** admin@deltagrid.io
- **Password:** admin123

## 🗄️ Database Schema

The database includes the following tables:
- `users` - User accounts and profiles
- `services` - Monitored services and their status
- `metrics` - Collected performance metrics
- `incidents` - System incidents and issues
- `alerts` - Generated alerts
- `recovery_actions` - Recovery operation logs
- `audit_logs` - Complete audit trail
- `predictions` - AI-generated predictions
- `trace_logs` - Distributed tracing data

## 🐳 Docker & Kubernetes

### Docker Compose
The `docker-compose.yml` file defines the core services:
- `mysql` - MySQL database
- `redis` - Redis cache
- (Optional) `kafka` & `zookeeper` - Event streaming

### Kubernetes
Kubernetes manifests are available in the `k8s/` directory for production deployment:
- `mysql.yaml` - MySQL deployment
- `redis.yaml` - Redis deployment
- `backend.yaml` - Backend API service
- `frontend.yaml` - Frontend web service
- `kustomization.yaml` - Kustomize configuration

## 📁 Project Structure

```
Delta Grid/
├── frontend/              # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── (dashboard)/  # Dashboard pages
│   │   │   ├── auth/        # Authentication pages
│   │   │   ├── globals.css  # Global styles
│   │   │   └── layout.tsx   # Root layout
│   │   ├── components/      # Reusable components
│   │   │   ├── ui/        # Shadcn UI components
│   │   │   └── layout/    # Layout components
│   │   └── lib/           # Utility functions
│   ├── Dockerfile
│   └── package.json
├── backend/              # Fastify backend
│   ├── prisma/          # Prisma schema and seed
│   ├── src/
│   │   ├── index.ts     # Server entry point
│   │   └── routes/      # API routes
│   ├── Dockerfile
│   └── package.json
├── k8s/                 # Kubernetes manifests
├── docker-compose.yml
├── package.json         # Root package.json
├── INSTALLATION.md      # Detailed installation guide
└── README.md
```

## 📈 Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] Export metrics and logs as CSV/PDF
- [ ] Advanced time-series analytics
- [ ] Multi-cluster management
- [ ] More AI-driven features
- [ ] Custom dashboard widgets
- [ ] API rate limiting
- [ ] Advanced RBAC with fine-grained permissions
- [ ] SSO integration

## 📄 License

MIT License - feel free to use this project for learning and development purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by DeltaGrid Team
