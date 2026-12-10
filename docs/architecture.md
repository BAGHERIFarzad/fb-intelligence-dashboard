# Application Architecture

## Overview

FB Intelligence is a client-only React dashboard. It is implemented as one application view in `src/App.tsx`, with dashboard styling in `src/App.css` and global/responsive rules in `src/index.css`. Vite is the development and build tool.

The application has no backend, database, authentication system, live telemetry feed, or AI provider integration. Agent records, range metrics, and assistant text are generated from static TypeScript data or local browser state.

```mermaid
flowchart LR
    UI[App.tsx] --> State[React local state]
    State --> Metrics[Range metrics and KPI cards]
    State --> Agents[Static agent records and filters]
    State --> Assistant[Prompt routing and response text]
    Metrics --> FB1[FB Components data package]
    Agents --> FB2[RadialProgress]
    Assistant --> FB3[AI package components]
    UI --> FB4[GlowButton]
```

## React Organization

`src/main.tsx` creates the React root and renders `App`.

`src/App.tsx` owns the complete dashboard surface:

- Sidebar and mobile navigation
- Date-range control and refresh action
- KPI and throughput presentation
- SVG activity chart
- Reliability radial indicators
- Agent table and status filters
- Assistant prompt and streaming response

No application-wide state library or routing framework is used. All behavior is local to `App` unless supplied by a FB Components package.

## State Management

`App` uses React hooks:

- `dateRange` stores the active reporting range.
- `statusFilter` stores the agent status filter.
- `activeNav` tracks the selected sidebar destination.
- `mobileNavOpen` controls the off-canvas mobile navigation.
- `refreshing` controls refresh loading and button state.
- `metrics` stores the currently displayed KPI values.
- `streamText` stores the assistant response text.
- `isStreaming` prevents overlapping prompt submissions.
- `streamTimerRef` owns the assistant simulation timeout.
- `refreshTimerRef` owns the refresh timeout.

The static `rangeMetrics` and `activityByRange` records are selected in memory. `useMemo` derives the filtered agent list only when `statusFilter` changes.

## Simulated Data Flow

```mermaid
sequenceDiagram
    participant User
    participant App
    participant LocalData
    participant FBComponents

    User->>App: Select date range
    App->>LocalData: Read matching rangeMetrics and activityByRange
    LocalData-->>App: Return simulated values
    App->>FBComponents: Render MetricGrid and chart values

    User->>App: Refresh metrics
    App->>App: Set refreshing and start one timeout
    App->>App: Increment requests and adjust success/latency
    App->>FBComponents: Render updated KPI values
```

The `24 hours`, `7 days`, and `30 days` options correspond to static metric objects and twelve-point activity arrays. Changing the range updates both the KPI metrics and the chart values. Refreshing adds 64 requests, increases success by up to 0.1 percentage point, and reduces latency by 3 ms until the defined limits are reached.

These values are clearly presented with `SIMULATED DATA` and `SIMULATED RESPONSE` labels. They are not production measurements.

## Date Range and Filtering Logic

The date-range select casts the selected option to the `DateRange` union and updates `dateRange` and `metrics` directly in the change handler. The chart selects the matching activity array without a network request.

The agent table filters the static `agents` array with:

```ts
agents.filter((agent) =>
  statusFilter === "All" || agent.status === statusFilter
)
```

The filter buttons expose `aria-pressed` state so the active filter is programmatically represented.

## Streaming Response Simulation

Prompt submission is handled locally in `submitPrompt(prompt)`.

1. Repeated submissions are blocked while `isStreaming` is true.
2. The prompt is converted to lowercase for keyword matching.
3. Reliability/status/agent, latency/performance, or request/traffic keywords select a deterministic response.
4. Other prompts receive a generic stable summary.
5. `streamText` receives the complete response string.
6. `StreamingResponse` reveals that string progressively.
7. A timeout marks streaming complete after enough time for the response length.

```mermaid
flowchart TD
    Input[Prompt submitted] --> Guard{isStreaming?}
    Guard -->|Yes| Ignore[Ignore duplicate submission]
    Guard -->|No| Classify[Keyword classification]
    Classify --> Reliability[Reliability response]
    Classify --> Latency[Latency response]
    Classify --> Traffic[Request response]
    Classify --> General[General simulated response]
    Reliability --> Stream[Set streamText and isStreaming]
    Latency --> Stream
    Traffic --> Stream
    General --> Stream
    Stream --> Timer[Length-based timeout]
    Timer --> Complete[Set isStreaming false]
```

The response text explicitly identifies the values as simulated data and does not make a live model call.

## Timer Lifecycle and Cleanup

The app owns one timeout for refresh metrics and one timeout for prompt streaming. Starting a new refresh or prompt clears or guards the relevant operation as follows:

- Refresh is ignored while `refreshing` is true.
- Prompt submission is ignored while `isStreaming` is true.
- A previous streaming timeout is cleared before a new prompt timeout is registered.
- A single effect cleanup clears both refs when `App` unmounts.

This prevents independent overlapping refresh and streaming operations from accumulating uncontrolled timers.

## FB Components Integration

The package is pinned to exactly `0.1.8` and loaded through published entry points:

```text
@farzadbagheri/fb-components/data + data.css
@farzadbagheri/fb-components/ai + ai.css
@farzadbagheri/fb-components/buttons + buttons.css
```

| Local feature | Component |
| --- | --- |
| KPI cards | `MetricGrid` |
| Request throughput | `AnimatedCounter` |
| Agent health | `RadialProgress` |
| Prompt composer | `AiPromptBox` |
| Assistant output | `StreamingResponse` |
| Refresh action | `GlowButton` |

The package components receive the displayed demo values as props. Their package implementations are not copied into the application.

## Responsive Layout

The desktop dashboard uses a 238 px sidebar and a fluid main area. At 1360 px and below, the analytics grid stacks so the reliability panel retains enough width. At 1080 px, the assistant layout stacks and the radial panel receives a bounded width.

At 820 px and below:

- The sidebar becomes an off-canvas fixed navigation.
- The mobile menu button becomes visible.
- KPI grids use two columns, then one column below 520 px.
- Radial indicators resize to 92 px, then 78 px on narrow screens.
- Filter controls wrap and the agent table uses horizontal scrolling.

The layout was checked at 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 390×844, and 320×640.

## Accessibility

- Navigation uses a labeled aside and semantic buttons.
- The active navigation item exposes `aria-current="page"`.
- The mobile menu exposes `aria-expanded` and Escape closes it.
- The date range, status filters, refresh action, prompt input, and prompt suggestions have accessible names or native labels.
- The native chart SVG exposes `role="img"` and a date-aware `aria-label`.
- `RadialProgress` uses the component's `ariaLabel` prop; the package maps it to the rendered native `aria-label`.
- Visible `:focus-visible` outlines are configured for buttons, selects, and textareas.
- A `prefers-reduced-motion` media query disables visual motion and smooth scrolling.

## Runtime Boundary

The architecture intentionally stops at browser state and package rendering. No network API, MCP client, AI SDK, WebSocket, database, or production telemetry library is initialized by the application.
