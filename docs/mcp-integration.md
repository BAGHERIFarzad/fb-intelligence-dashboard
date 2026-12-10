# FB Components MCP Integration

## Model Context Protocol

Model Context Protocol (MCP) is a standard interface that lets compatible developer tools discover and call structured capabilities from a server. In this project, MCP is used only during development to inspect the public FB Components library, not to provide runtime dashboard features.

The published dashboard bundle does not import an MCP client and does not make MCP requests.

## Public MCP Endpoint

The VS Code configuration points to:

```text
https://farzadbagheri.com/api/mcp
```

The configuration is stored in [`.vscode/mcp.json`](../.vscode/mcp.json):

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

The endpoint contains no API key or credential. It can expose public component discovery and documentation without authentication.

## Starting the MCP Connection in VS Code

1. Open this repository in VS Code.
2. Open GitHub Copilot Chat.
3. Switch to Agent mode if it is not already active.
4. Open the MCP server list or tools view.
5. Start or refresh the `fb-components` server.
6. Confirm that FB Components tools appear in the available MCP tools list.

If VS Code reports that the server was not discovered, reload the VS Code window after opening `.vscode/mcp.json`, then retry starting the server.

## Available MCP Tools

The connected public component MCP exposes seven tool operations:

| Tool | Purpose |
| --- | --- |
| `recommend_components` | Recommend components for a UI goal or user need |
| `search_components` | Search components by name, category, description, or technology |
| `get_component` | Retrieve component metadata, tier, technologies, exports, and source availability |
| `get_usage` | Retrieve installation and usage guidance, including a usage example |
| `get_source` | Retrieve public TypeScript and CSS source for an available public component |
| `get_installation` | Retrieve package installation and import guidance |
| `get_dependencies` | Retrieve package dependencies needed by a component |

A separate `list_components` operation is not exposed by the connected public MCP in this workspace.

Tool availability can depend on VS Code and MCP server configuration. Only public components are used here.

## How This Dashboard Used MCP

The dashboard was developed against the published package, with MCP used to:

- Discover components by interface and UI goal.
- Verify that `MetricGrid`, `AnimatedCounter`, `RadialProgress`, `AiPromptBox`, `StreamingResponse`, and `GlowButton` exist in the public package.
- Inspect usage examples before choosing props.
- Retrieve public source to verify exported TypeScript interfaces.
- Confirm package entry points and CSS imports.
- Catch stale validation examples, including the RadialProgress `ariaLabel` naming difference.

A practical example from this project is the RadialProgress review:

1. Call `get_usage` for `radial-progress`.
2. Check that usage uses `ariaLabel="Profile completion"`.
3. Call `get_source` for `radial-progress`.
4. Confirm `RadialProgressProps` includes `ariaLabel?: string`.
5. Verify that the implementation maps `ariaLabel` to native `aria-label` on the rendered progressbar.

The dashboard implementation uses the same package prop in [the app](../src/App.tsx):

```tsx
<RadialProgress
  value={item.value}
  size={112}
  strokeWidth={8}
  color={item.color}
  trackColor="#252d40"
  animated
  label={item.name.toUpperCase()}
  ariaLabel={`${item.name} reliability ${item.value}%`}
/>
```

## Discovering Components

A developer can ask Copilot to recommend or search components:

```text
Search the FB Components MCP catalog for React components suitable for
an operations dashboard. Recommend components for KPI metrics, animated
numbers, radial progress, AI prompts, streaming responses, and refresh actions.
```

This workflow normally uses `recommend_components`, `search_components`, or `get_component` before implementation.

## Retrieving Installation Guidance

After discovering a component, retrieve installation and usage information:

```text
Using FB Components MCP, call get_component and get_installation for
MetricGrid. Confirm its package entry point and CSS import, then show
only a public free-component example.
```

For this dashboard, the verified entry points are:

```tsx
import {
  AnimatedCounter,
  MetricGrid,
  RadialProgress,
} from "@farzadbagheri/fb-components/data";
import "@farzadbagheri/fb-components/data.css";

import {
  AiPromptBox,
  StreamingResponse,
} from "@farzadbagheri/fb-components/ai";
import "@farzadbagheri/fb-components/ai.css";

import { GlowButton } from "@farzadbagheri/fb-components/buttons";
import "@farzadbagheri/fb-components/buttons.css";
```

## Inspecting Public Source

Before implementing a feature, inspect the component interface and source:

```text
Use FB Components MCP get_usage and get_source for radial-progress.
Verify the public props and the native accessibility behavior. Compare the
result with src/mcp-validation/radial-progress.tsx before editing.
```

Source inspection is useful for confirming prop names, required and optional fields, package entry points, CSS behavior, and native DOM output. It does not replace local TypeScript checks and browser testing.

## Public and Protected Components

Free public components can return metadata and source through the public MCP interface. Public components indicate `sourceAvailable: true` and do not require authentication. Protected Pro components are a separate authenticated source tier; their source may require MCP authentication and was not requested or used for this dashboard.

This project uses only public component exports from `@farzadbagheri/fb-components` version `0.1.8`.

## Why No API Key Is Required

The configured public endpoint is anonymous. It exposes component discovery and public documentation for development. The dashboard repository contains no key, environment file, bearer token, or MCP credential.

No API key is required to:

- Start the public MCP connection.
- Discover public components.
- Retrieve public usage guidance.
- Inspect public component source.
- Install `@farzadbagheri/fb-components`.

Protected endpoints and Pro component source can require separate authentication and are outside this repository's scope.

## Development-Time MCP Versus Runtime

```mermaid
flowchart LR
    Developer[Developer and Copilot] --> MCP[Public FB Components MCP]
    MCP --> Docs[Metadata, usage, source]
    Docs --> Code[Dashboard source code]
    Code --> Build[Vite build]
    Build --> Browser[Browser dashboard]

    Browser -. no MCP connection .-> MCP
```

MCP influences generated implementation and documentation during development. At runtime, the browser uses the already installed npm package and local React state. It has no MCP server connection, no AI provider SDK, and no live backend.

## Practical Copilot Prompt

```text
Using the public FB Components MCP tools, inspect MetricGrid,
AnimatedCounter, RadialProgress, AiPromptBox, StreamingResponse, and
GlowButton. Verify their free public usage and TypeScript interfaces.
Do not retrieve protected sources or add MCP calls to the dashboard runtime.
Keep all implementation changes in this existing React application and
preserve deterministic simulated demo data.
```

For public documentation and component information, see:

- [Component library](https://github.com/BAGHERIFarzad/fb-components)
- [Component documentation](https://farzadbagheri.com/en/components)
- [MCP documentation](https://farzadbagheri.com/en/components/mcp)
