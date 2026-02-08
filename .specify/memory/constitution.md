<!-- SYNC IMPACT REPORT
Version change: 2.0.0 → 3.0.0
Modified principles: Phase III AI Chatbot → Phase IV Local Kubernetes Deployment (major addition)
Added sections: Infrastructure-Only Containerization, Kubernetes Deployment Standards, Docker Image Management, Helm Chart Creation, Minikube Standards, AI-Assisted DevOps Tool Integration
Removed sections: None
Templates requiring updates: ✅ plan-template.md, ✅ spec-template.md, ✅ tasks-template.md, ⚠ commands may need review
Follow-up TODOs: None
-->
# Todo AI Chatbot with Local Kubernetes Deployment (Phase IV) — MCP-Based Stateless Conversational System Constitution

## Core Principles

### I. Spec-Driven Development with Spec-Kit Plus
All development must follow the Spec-Driven Development (SDD) methodology with formal specifications (specs/), architectural plans (plan.md), and testable tasks (tasks.md). No implementation work begins without approved specifications. All outputs must strictly follow user intent with Prompt History Records (PHRs) created automatically for every user prompt.

### II. Agent-Oriented Architecture
Development MUST leverage predefined agents from `/agents` with clearly defined responsibilities. Agents must operate strictly within their documented scope. Cross-agent coordination must be explicit and reviewable. Key agents include api-backend-architect, database-schema-engineer, auth-hardening-engineer, fullstack-integration-orchestrator, todo-orchestrator, specification-architect, quality-integration-engineer.

### III. Stateless Backend with Persistent Conversation State
The backend must remain stateless while maintaining persistent conversation state in the database. All conversation history must be reconstructed from the database per request. No in-memory session storage permitted. Conversation continuity must survive server restarts.

### IV. MCP-Based Tool Execution
All AI interactions must occur through MCP (Model Context Protocol) tools. The MCP server must expose ONLY the following stateless tools: add_task, list_tasks, update_task, complete_task, delete_task. All state changes must persist to the database. Tool input/output schemas must be strictly enforced.

### V. Security, Correctness, and User Isolation
Security, correctness, and user isolation are non-negotiable standards. All chatbot requests require authenticated user context. User identity must be derived from Better Auth, not client input. OpenRouter API keys stored only in environment variables. Secrets must never be committed to version control.

### VI. Professional Delegation and Zero Manual Coding
Tasks MUST be executed using skills from `/skills` including agent-delegation, task-decomposition, workflow-sequencing, context-documentation-retrieval, rest-api-implementation, database-schema-design, acceptance-criteria-definition. No manual code edits or hot fixes permitted. Any scope change requires spec updates.

### VII. Infrastructure-Only Containerization and Deployment
Phase IV work is infrastructure-only and strictly limited to containerization, Docker image management, Helm chart creation, and Minikube-based Kubernetes deployment of the existing frontend and backend. NO UI or business-logic changes permitted. Containerization must preserve all existing functionality without modification.

## Technical Standards

### Backend Requirements
- FastAPI framework with proper async support for stateless operations
- Pydantic models for all request/response schemas with strict validation
- SQLModel for database ORM operations with Neon Serverless PostgreSQL
- RESTful API design with single endpoint: POST /api/{user_id}/chat
- JWT token validation and user context management from Better Auth
- MCP SDK integration for tool-based AI execution

### Database Standards
- Required models: Task, Conversation, Message
- All records must be scoped by authenticated user_id
- Indexes on frequently queried fields (user_id, conversation_id, created_at)
- Proper foreign key constraints between users, conversations, and messages
- Migration strategy for schema changes
- Data validation at the database level to prevent cross-user data leakage

### AI & Model Standards
- All LLM calls MUST be routed through OpenRouter
- No hardcoded API keys or model names
- Model configuration must be environment-driven
- AI agents must not directly access the database
- All task mutations must occur through MCP tools only

### MCP Standards
- MCP server must expose ONLY the following tools: add_task, list_tasks, update_task, complete_task, delete_task
- MCP tools must be stateless
- All state changes must persist to the database
- Tool input/output schemas must be strictly enforced
- MCP server must be independently testable and auditable

### Chatbot API Standards
- Single stateless endpoint: POST /api/{user_id}/chat
- No in-memory session storage permitted
- Conversation history must be reconstructed from the database per request
- User messages, assistant responses, and tool calls must be persisted
- Tool invocation logs must be traceable for debugging and review

### Agent Utilization Standards
- Development MUST leverage predefined agents from `/agents`
- Agents must operate strictly within their documented responsibilities
- No agent may perform tasks outside its defined scope
- Cross-agent coordination must be explicit and reviewable

### Skill Utilization Standards
- Tasks MUST be executed using skills from `/skills`
- Skills must be applied deliberately, not implicitly
- Skill usage must align with the current Agentic Dev Stack phase

### Kubernetes Deployment Standards
- Local deployment using Minikube as the mandated platform
- Containerization of existing frontend and backend services using Docker
- Docker image management following best practices (multi-stage builds, minimal base images)
- Helm chart creation for consistent, reproducible deployments
- Strict separation between infrastructure and application concerns
- No modifications to application code during containerization process
- Environment variable management through Kubernetes ConfigMaps and Secrets
- Service discovery and networking using Kubernetes native services
- Resource allocation and limits defined in deployment configurations

### Docker Image Management
- Multi-stage Docker builds to minimize image size
- Use of minimal base images (alpine, distroless) where possible
- Proper layer caching for efficient rebuilds
- Security scanning of base images
- Tagging strategy aligned with Git commit hashes and semantic versioning
- Image registry management for local and remote deployments

### Helm Chart Creation
- Parameterized Helm charts for environment-specific configurations
- Standard directory structure following Helm best practices
- Template validation and linting using helm lint
- Dependency management for external charts
- Values file organization for different environments (dev, staging, prod)
- Chart testing using helm test and conftest

### Minikube Standards
- Local development environment using Minikube
- Resource allocation appropriate for local development
- Persistent volume configuration for database persistence
- Ingress configuration for local service access
- Addon management (dashboard, ingress, metrics-server)
- Profile management for multiple local clusters

### AI-Assisted DevOps Tool Integration
- Integration with kubectl-ai for intelligent Kubernetes command assistance
- Use of kagent for automated Kubernetes operations
- Docker AI Agent Gordon for containerization optimization (when available)
- Automated validation of Kubernetes manifests
- Continuous deployment pipeline simulation for local development

### Development Workflow
- Agentic Dev Stack workflow is mandatory: sp.constitution → sp.specify → sp.plan → sp.tasks → sp.implement
- Isolated virtual environments (UV) for backend and frontend
- Git workflow with feature branches and pull requests
- Pre-commit hooks for code quality and formatting
- Spec-driven task breakdown before implementation
- Reproducible, prompt-only execution for infrastructure deployment

## Development Process

### Feature Implementation
- Specifications must be written and approved before coding begins
- Architectural decisions documented in ADRs when significant
- Tasks broken down into small, testable units
- Code reviews required for all pull requests
- Automated testing coverage for all new functionality
- Adherence to Agentic Dev Stack phases: constitution, specify, plan, tasks, implement

### Quality Assurance
- Unit tests for all backend endpoints and MCP tools
- Integration tests for API-MCP communication
- End-to-end tests for critical user flows
- Performance testing for responsive AI interactions
- Security testing for authentication and authorization
- MCP tool functionality testing
- Kubernetes deployment validation and health checks
- Infrastructure as code validation and linting

## Governance

This constitution serves as the authoritative guide for all development activities in Phase IV. All team members must adhere to these principles. Changes to this constitution require formal approval through the project governance process. All pull requests must demonstrate compliance with these principles. Code reviews will verify adherence to the technical standards outlined herein.

All Phase IV infrastructure code must exist under: /k8s/charts, /k8s/manifests, /docker, /helm, /deployments

**Version**: 3.0.0 | **Ratified**: 2026-01-04 | **Last Amended**: 2026-02-03