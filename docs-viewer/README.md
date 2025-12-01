# Documentation Viewer

Simple web app to visualize the complete development history of the Home Business Marketplace project.

## Usage

1. **Open the viewer:**
   ```bash
   # Serve locally (any HTTP server)
   cd docs-viewer
   python -m http.server 8080
   # OR
   npx serve .
   ```

2. **Access:** http://localhost:8080

## Features

- **Project Overview** - Tech stack, constraints, duration
- **Task History** - All 7 tasks with expandable details
- **Prompt & Response** - Complete conversation for each task
- **Compact Export** - Copy condensed history for future LLMs

## Data Source

Reads from `../prompt-and-responses.json` which contains:
- Complete user prompts for each task
- My responses and deliverables
- Architecture decisions and key features
- Compact summary for LLM context

## Use Cases

1. **Review Development Process** - Click through each task to see progression
2. **Documentation** - Complete record of decisions and implementations  
3. **LLM Context** - Copy compact history to provide context to future AI assistants
4. **Team Onboarding** - Understand how the system was built iteratively

## Structure

- **T0-BOOT** → Monorepo setup with TDD
- **T1-API** → OpenAPI specs and mock servers
- **T2-LISTINGS** → DynamoDB backend with H3 indexing
- **T3-DEVICES** → Device registration and proximity search
- **T4-NOTIFY** → Event-driven notifications with Pinpoint
- **T5-WEB** → React frontend with MapLibre GL
- **T6-CICD** → CDK infrastructure and CI/CD
- **T7-HARDEN** → Production monitoring and compliance