import { useEffect, useMemo, useRef, useState } from "react";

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

import "./App.css";

type AgentStatus = "Healthy" | "Warning" | "Offline";
type StatusFilter = "All" | AgentStatus;
type DateRange = "24 hours" | "7 days" | "30 days";

interface Agent {
  name: string;
  role: string;
  status: AgentStatus;
  success: number;
  requests: number;
  latency: number;
}

const agents: Agent[] = [
  { name: "Atlas Core", role: "Request routing", status: "Healthy", success: 99.2, requests: 18420, latency: 412 },
  { name: "Nova Analyst", role: "Forecast analysis", status: "Healthy", success: 97.8, requests: 12760, latency: 684 },
  { name: "Relay 04", role: "Tool orchestration", status: "Warning", success: 94.1, requests: 8310, latency: 920 },
  { name: "Sentinel QA", role: "Output validation", status: "Healthy", success: 99.6, requests: 10640, latency: 338 },
  { name: "Echo Support", role: "Customer assistance", status: "Offline", success: 88.4, requests: 2920, latency: 1284 },
];

const rangeMetrics: Record<DateRange, { requests: number; agents: number; success: number; latency: number }> = {
  "24 hours": { requests: 12842, agents: 8, success: 98.7, latency: 684 },
  "7 days": { requests: 86431, agents: 8, success: 97.9, latency: 702 },
  "30 days": { requests: 347204, agents: 8, success: 96.8, latency: 718 },
};

const activityByRange: Record<DateRange, number[]> = {
  "24 hours": [34, 44, 41, 58, 54, 67, 61, 72, 64, 79, 74, 88],
  "7 days": [48, 52, 61, 58, 67, 72, 69, 78, 74, 82, 88, 91],
  "30 days": [42, 49, 45, 55, 64, 61, 70, 68, 77, 83, 79, 86],
};

const navItems = [
  { id: "overview", label: "Overview", icon: "01" },
  { id: "analytics", label: "Analytics", icon: "02" },
  { id: "agents", label: "Agents", icon: "03" },
  { id: "assistant", label: "Assistant", icon: "04" },
];

function formatRequests(value: number) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toString();
}

export default function App() {
  const [dateRange, setDateRange] = useState<DateRange>("24 hours");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [activeNav, setActiveNav] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [metrics, setMetrics] = useState(rangeMetrics["24 hours"]);
  const [streamText, setStreamText] = useState(
    "FB Intelligence is ready. Ask for a reliability summary, latency review, or agent status overview.",
  );
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimerRef = useRef<number | null>(null);
  const refreshTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = "FB Intelligence — AI Operations Dashboard";
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileNavOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileNavOpen]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) window.clearTimeout(streamTimerRef.current);
      if (refreshTimerRef.current !== null) window.clearTimeout(refreshTimerRef.current);
    };
  }, []);

  const filteredAgents = useMemo(
    () => agents.filter((agent) => statusFilter === "All" || agent.status === statusFilter),
    [statusFilter],
  );

  const activity = activityByRange[dateRange];
  const chartWidth = 720;
  const chartHeight = 220;
  const chartPoints = activity.map((value, index) => {
    const x = 22 + (index * (chartWidth - 44)) / (activity.length - 1);
    const y = chartHeight - 18 - (value / 100) * (chartHeight - 38);
    return `${x},${y}`;
  }).join(" ");
  const chartArea = `22,${chartHeight - 18} ${chartPoints} ${chartWidth - 22},${chartHeight - 18}`;

  function navigateTo(sectionId: string) {
    setActiveNav(sectionId);
    setMobileNavOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function refreshMetrics() {
    if (refreshing) return;
    setRefreshing(true);
    refreshTimerRef.current = window.setTimeout(() => {
      setMetrics((current) => ({
        ...current,
        requests: current.requests + 64,
        success: Math.min(99.9, current.success + 0.1),
        latency: Math.max(100, current.latency - 3),
      }));
      setRefreshing(false);
      refreshTimerRef.current = null;
    }, 850);
  }

  function submitPrompt(prompt: string) {
    if (isStreaming) return;
    setIsStreaming(true);

    const normalized = prompt.toLowerCase();
    let response: string;
    if (normalized.includes("reliability") || normalized.includes("status") || normalized.includes("agent")) {
      response = `Three of five agents are healthy. Atlas Core leads with 99.2% success, while Relay 04 is at 94.1% and needs attention. Echo Support is offline and has the highest latency at 1.284 seconds. For the ${dateRange} range, overall success is ${metrics.success.toFixed(1)}%.`;
    } else if (normalized.includes("latency") || normalized.includes("speed") || normalized.includes("performance")) {
      response = `Average latency is ${metrics.latency} ms for the selected ${dateRange} range. Sentinel QA is fastest at 338 ms, followed by Atlas Core at 412 ms. Relay 04 and Echo Support are the main bottlenecks and may require inspection.`;
    } else if (normalized.includes("request") || normalized.includes("traffic") || normalized.includes("usage")) {
      response = `There are ${formatRequests(metrics.requests)} simulated AI requests in the ${dateRange} range. Request volume peaks near the end of the activity curve, with Atlas Core handling the largest share and Sentinel QA providing the highest validation success.`;
    } else {
      response = `Based on the simulated ${dateRange} dashboard data, operations are stable at ${metrics.success.toFixed(1)}% success across ${metrics.agents} active agents. Average latency is ${metrics.latency} ms, with 3 healthy agents, 1 warning, and 1 offline agent. This summary does not use a live AI provider or backend.`;
    }

    setStreamText(response);
    if (streamTimerRef.current !== null) window.clearTimeout(streamTimerRef.current);
    streamTimerRef.current = window.setTimeout(() => {
      setIsStreaming(false);
      streamTimerRef.current = null;
    }, Math.max(1200, response.length * 24));
  }

  const metricItems = [
    { label: "AI requests", value: formatRequests(metrics.requests), delta: "+12.8%", positive: true },
    { label: "Active agents", value: metrics.agents.toString(), delta: "+2", positive: true },
    { label: "Success rate", value: `${metrics.success.toFixed(1)}%`, delta: "+0.4%", positive: true },
    { label: "Avg. latency", value: `${metrics.latency}ms`, delta: "-42ms", positive: true },
  ];

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${mobileNavOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <button className="brand" type="button" onClick={() => navigateTo("overview")} aria-label="FB Intelligence overview">
          <span className="brand-mark" aria-hidden="true">FB</span>
          <span>
            <strong>FB Intelligence</strong>
            <small>AI Operations</small>
          </span>
        </button>

        <nav>
          <span className="nav-eyebrow">Workspace</span>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeNav === item.id ? "nav-item is-active" : "nav-item"}
              aria-current={activeNav === item.id ? "page" : undefined}
              onClick={() => navigateTo(item.id)}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="system-card">
          <div className="system-heading">
            <span>System status</span>
            <span className="live-dot" role="img" aria-label="Demo environment operational" />
          </div>
          <strong>Operational</strong>
          <div className="system-bar"><span /></div>
          <small>Demo environment · V0.1.8</small>
        </div>
      </aside>

      {mobileNavOpen && <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}

      <main className="dashboard-main">
        <header className="topbar">
          <div className="title-block">
            <button className="menu-button" type="button" aria-label="Open navigation" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen(true)}>
              <span />
              <span />
              <span />
            </button>
            <div>
              <p>OPERATIONS / OVERVIEW</p>
              <h1>AI Operations Dashboard</h1>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="range-control">
              <span>Date range</span>
              <select
                value={dateRange}
                onChange={(event) => {
                  const nextRange = event.target.value as DateRange;
                  setDateRange(nextRange);
                  setMetrics(rangeMetrics[nextRange]);
                }}
                aria-label="Date range"
              >
                <option>24 hours</option>
                <option>7 days</option>
                <option>30 days</option>
              </select>
            </label>
            <GlowButton
              onClick={refreshMetrics}
              background="#6961d9"
              glowColor="#7770ed"
              textColor="#ffffff"
              glow={18}
              radius={8}
              fontSize={12}
              paddingX={16}
              disabled={refreshing}
            >
              {refreshing ? "Refreshing…" : "Refresh metrics"}
            </GlowButton>
          </div>
        </header>

        <section id="overview" className="dashboard-section overview-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Live overview</span>
              <h2>Operations pulse</h2>
            </div>
            <span className="demo-badge">SIMULATED DATA</span>
          </div>

          {refreshing ? (
            <div className="loading-grid" aria-label="Refreshing metrics">
              {[0, 1, 2, 3].map((item) => <div className="skeleton-card" key={item} />)}
            </div>
          ) : (
            <MetricGrid
              className="kpi-grid"
              items={metricItems}
              columns={4}
              radius={8}
              accent="#7770ed"
              background="#111827"
            />
          )}

          <div className="throughput-card">
            <div className="throughput-copy">
              <span>Live throughput</span>
              <small>Requests / second</small>
            </div>
            <AnimatedCounter
              value={94}
              duration={1.2}
              color="#f8fafc"
              accent="#62d6a4"
              fontSize={42}
              suffix=""
              label="CURRENT RATE"
              delta="+6.4%"
              decimals={0}
            />
          </div>
        </section>

        <section id="analytics" className="dashboard-section analytics-grid">
          <article className="panel activity-panel">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">Volume</span>
                <h2>AI request activity</h2>
              </div>
              <span className="trend-chip">↗ 12.8%</span>
            </div>

            <div className="chart-wrap">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label={`AI request activity over ${dateRange}`}>
                {[55, 105, 155, 205].map((y) => (
                  <line key={y} x1="22" y1={y} x2={chartWidth - 22} y2={y} className="chart-grid-line" />
                ))}
                <defs>
                  <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7770ed" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#7770ed" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={chartArea} fill="url(#activityFill)" />
                <polyline points={chartPoints} fill="none" className="chart-line" />
                {activity.map((value, index) => {
                  const x = 22 + (index * (chartWidth - 44)) / (activity.length - 1);
                  const y = chartHeight - 18 - (value / 100) * (chartHeight - 38);
                  return <circle key={`${value}-${index}`} cx={x} cy={y} r="3.5" className="chart-point" />;
                })}
              </svg>
              <div className="chart-axis" aria-hidden="true">
                <span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>24:00</span>
              </div>
            </div>
          </article>

          <article className="panel reliability-panel">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">Reliability</span>
                <h2>Agent health</h2>
              </div>
            </div>
            <div className="radial-grid">
              {[
                { name: "Routing", value: 99, color: "#62d6a4" },
                { name: "Analysis", value: 97, color: "#7770ed" },
                { name: "Validation", value: 99, color: "#62d6a4" },
              ].map((item) => (
                <div className="radial-item" key={item.name}>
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
                </div>
              ))}
            </div>
          </article>
        </section>

        <section id="agents" className="dashboard-section panel agents-panel">
          <div className="panel-heading table-heading">
            <div>
              <span className="section-kicker">Fleet</span>
              <h2>Agent monitoring</h2>
            </div>
            <div className="filter-tabs" aria-label="Filter agents by status">
              {(["All", "Healthy", "Warning", "Offline"] as StatusFilter[]).map((status) => (
                <button
                  type="button"
                  key={status}
                  className={statusFilter === status ? "is-active" : ""}
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {filteredAgents.length === 0 ? (
            <div className="empty-state">
              <strong>No agents in this view</strong>
              <span>Choose another status filter to restore the fleet list.</span>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Agent</th><th>Status</th><th>Success</th><th>Requests</th><th>Latency</th></tr>
                </thead>
                <tbody>
                  {filteredAgents.map((agent) => (
                    <tr key={agent.name}>
                      <td><div className="agent-name"><span className="agent-avatar">{agent.name.slice(0, 2).toUpperCase()}</span><div><strong>{agent.name}</strong><small>{agent.role}</small></div></div></td>
                      <td><span className={`status status-${agent.status.toLowerCase()}`}><i />{agent.status}</span></td>
                      <td>{agent.success}%</td>
                      <td>{formatRequests(agent.requests)}</td>
                      <td>{agent.latency} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section id="assistant" className="dashboard-section panel assistant-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">FB Assistant</span>
              <h2>Operations copilot</h2>
            </div>
            <span className="demo-badge">SIMULATED RESPONSE</span>
          </div>

          <div className="assistant-layout">
            <div className="response-column">
              {isStreaming ? (
                <StreamingResponse
                  text={streamText}
                  accent="#7770ed"
                  textColor="#e9edf6"
                  speed={18}
                  showCursor
                  showStatus
                  statusLabel="ANALYZING DEMO DATA"
                />
              ) : (
                <StreamingResponse
                  key={streamText}
                  text={streamText}
                  accent="#7770ed"
                  textColor="#e9edf6"
                  speed={2}
                  showCursor={false}
                  showStatus
                  statusLabel="COMPLETE"
                />
              )}
              <div className="prompt-suggestions" aria-label="Suggested prompts">
                {["Summarize agent reliability", "Review latency", "Explain request volume"].map((prompt) => (
                  <button type="button" key={prompt} disabled={isStreaming} onClick={() => submitPrompt(prompt)}>{prompt}</button>
                ))}
              </div>
            </div>

            <AiPromptBox
              placeholder="Ask about dashboard operations…"
              background="#101625"
              accent="#7770ed"
              textColor="#f8fafc"
              radius={8}
              minHeight={170}
              showModel
              showAttachment={false}
              modelLabel="FB AI · DEMO"
              disabled={isStreaming}
              onSubmit={submitPrompt}
            />
          </div>
        </section>
      </main>
    </div>
  );
}