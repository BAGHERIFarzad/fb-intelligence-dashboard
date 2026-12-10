# FB Intelligence — AI Operations Dashboard

[![Version](https://img.shields.io/badge/version-1.0.0-7770ed.svg)](./package.json)
[![React](https://img.shields.io/badge/React-19-61dafb.svg?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646cff.svg?logo=vite&logoColor=white)](https://vite.dev)
[![FB Components](https://img.shields.io/badge/FB%20Components-0.1.8-62d6a4.svg)](https://github.com/BAGHERIFarzad/fb-components)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?logo=vercel)](https://fb-intelligence-dashboard-ten.vercel.app/)

A premium dark operations dashboard demonstrating real MCP-assisted React development. GitHub Copilot worked with the public FB Components MCP server to discover components, verify public APIs and source, and implement six actual components from the published `@farzadbagheri/fb-components` package in a React 19, TypeScript, and Vite application.

All metrics, agent states, refresh updates, and assistant responses are **simulated**. The dashboard is a deterministic frontend demo; it does not connect to a real AI provider, live monitoring system, or production backend.

## Live Demo

Experience FB Intelligence directly in your browser:

**[Launch FB Intelligence — AI Operations Dashboard](https://fb-intelligence-dashboard-ten.vercel.app/)**

No installation, account, or API key is required.

The live application demonstrates six published FB Components, responsive dashboard design, interactive analytics, agent monitoring, and simulated AI assistant responses.

Built with React, TypeScript, Vite, and FB Components through real MCP-assisted development. Deployed on Vercel.

## Screenshots

### Desktop

![FB Intelligence dashboard at 1920 px](docs/screenshots/viewport-1920x1080.png)

![FB Intelligence dashboard at 1280 px](docs/screenshots/viewport-1280x800.png)

### Mobile

![FB Intelligence dashboard at 390 px](docs/screenshots/viewport-390x844.png)

![FB Intelligence dashboard at 320 px](docs/screenshots/viewport-320x640.png)

## Features

- Date-range switching for 24 hours, 7 days, and 30 days
- Refreshable KPI metrics with a loading state
- AI request activity chart
- Agent health radial indicators
- Filterable agent monitoring table
- Responsive sidebar and mobile navigation
- Deterministic simulated assistant responses
- Progressive streaming response presentation
- Keyboard focus states and reduced-motion support
- Accessible names for controls, charts, and progress indicators

## Technology Stack

- React 19 and React DOM
- TypeScript
- Vite 8
- Oxlint
- Native SVG and CSS
- `@farzadbagheri/fb-components` 0.1.8

## FB Components

The dashboard imports these actual published components; it does not recreate their implementations locally:

| Component | Package entry | Usage |
| --- | --- | --- |
| `MetricGrid` | `@farzadbagheri/fb-components/data` | KPI cards |
| `AnimatedCounter` | `@farzadbagheri/fb-components/data` | Throughput counter |
| `RadialProgress` | `@farzadbagheri/fb-components/data` | Agent health indicators |
| `AiPromptBox` | `@farzadbagheri/fb-components/ai` | Assistant prompt composer |
| `StreamingResponse` | `@farzadbagheri/fb-components/ai` | Simulated response rendering |
| `GlowButton` | `@farzadbagheri/fb-components/buttons` | Refresh action |

## MCP-Assisted Development

The public FB Components MCP server was used during development to discover components, inspect usage guidance and source, and verify public package APIs. MCP integration is a development-time workflow. The running dashboard makes no MCP requests and does not require an API key.

See [MCP Integration](docs/mcp-integration.md) for setup and tool details.

## Getting Started

### Prerequisites

- Node.js 22 LTS or newer within Vite's supported engine range
- npm

Node.js 22.12 or newer is recommended. Vite 8.4.1 also accepts Node.js `^20.19.0` or `>=22.12.0`.

### Installation

```sh
npm ci
```

### Start Development

```sh
npm run dev -- --port 5180 --strictPort
```

Open `http://localhost:5180/`.

## Development Commands

```sh
npm run dev -- --port 5180 --strictPort
npm run lint
npm run build
npm run preview
```

## VS Code MCP Configuration

The public MCP endpoint is configured in [`.vscode/mcp.json`](.vscode/mcp.json):

```json
{
  "servers": {
    "fb-components": {
      "type": "http",
      "url": "https://farzadbagheri.com/api/mcp"
    }
  }
}
```

Open GitHub Copilot Chat in Agent mode, start or refresh the `fb-components` MCP server, and use the component discovery tools in VS Code.

## Project Structure

```text
src/
  App.tsx                    Application UI and local state
  App.css                    Dashboard layout and component styling
  index.css                  Global styles and responsive rules
  main.tsx                   React entry point
  assets/                    Existing assets
  mcp-validation/            23 FB Components MCP validation examples
docs/
  architecture.md            Implementation architecture
  mcp-integration.md         MCP setup and development workflow
  screenshots/               Release viewport captures
public/
  fb-intelligence.svg        FB Intelligence favicon
index.html                   Document metadata
package.json                Release and dependency metadata
package-lock.json           Reproducible dependency lock
```

## Accessibility and Responsive Design

- Semantic navigation, labels, buttons, tables, and heading hierarchy
- Visible `:focus-visible` styles
- Mobile navigation state with `aria-expanded` and `aria-current`
- Radial progress names through RadialProgress's `ariaLabel` property
- Native SVG chart and status accessibility labels
- Reduced-motion handling in CSS
- Verified at 1920, 1440, 1280, 1024, 768, 390, and 320 px widths

## Build and Validation

```sh
npx tsc --noEmit -p tsconfig.app.json
npm run lint
npm run build
```

The production build is written to `dist/`.

## Current Limitations

- Metrics are simulated demo values.
- Agent activity and status are static demonstration data.
- Assistant output uses local keyword checks, not a language model.
- Refreshes update only in-memory React state.
- There is no authentication, database, API integration, or production monitoring backend.
- MCP is not used by the dashboard at application runtime.

## Author

**Farzad Bagheri**

- [Website](https://farzadbagheri.com)
- [FB Components repository](https://github.com/BAGHERIFarzad/fb-components)
- [Component documentation](https://farzadbagheri.com/en/components)
- [MCP documentation](https://farzadbagheri.com/en/components/mcp)

## Related Documentation

- [Architecture](docs/architecture.md)
- [MCP Integration](docs/mcp-integration.md)

## License

This project is released under the MIT License.

See [LICENSE](./LICENSE) for details.