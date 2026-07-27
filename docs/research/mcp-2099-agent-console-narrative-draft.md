# MCP 2099 Agent Console

## OH-05 narrative draft / OH-05 叙事草案

**Source / 来源:** [`yydshly/mcp-2099-agent-console` README at `2c9a399513b00e5c250e8e363207af97538d4c6b`](https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md)

## Signal / 信号

**EN** — The pinned README frames MCP 2099 as a cinematic React/WebGL console for operating a generic Agent Platform. It describes a shared contract for profiles, task input, approvals, queue state, runtime events, results, and history. [`MCP-E-001`, `MCP-E-002`]

**中文** — 固定 README 将 MCP 2099 定位为操作通用 Agent Platform 的电影感 React/WebGL 控制台，并描述了涵盖 profiles、任务输入、审批、队列状态、runtime events、结果与历史的共享合约。[`MCP-E-001`、`MCP-E-002`]

## Question / 问题

**EN** — How can a console-flow demonstration remain useful while its claims are limited to the documented local adapter and contract boundary?

**中文** — 当主张被限定在文档化的本地 adapter 与合约边界内时，控制台流程演示如何保持有用？

## Hypothesis / 假设

**EN** — Keeping adapter state explicit can make a local demonstration legible: the Local Mock path is the documented current path, while the future remote adapter is a separate integration question. This is a research hypothesis, not a statement that remote connection has occurred.

**中文** — 明确 adapter 状态可使本地演示更易理解：Local Mock 路径是已文档化的当前路径，而 future remote adapter 是一个独立的集成问题。这是一项研究假设，不表示远端连接已经发生。

## Experiment / 实验

**EN** — The README’s documented local flow uses `VITE_AGENT_TRANSPORT=local-mock`; it says the repository currently runs with the Local Mock adapter so the task flow can be demonstrated without a backend. The default transport is `local-mock`. [`MCP-E-003`]

**中文** — README 记录的本地流程使用 `VITE_AGENT_TRANSPORT=local-mock`；它说明仓库当前通过 Local Mock adapter 运行，因此可在无后端时演示任务流程。默认 transport 为 `local-mock`。[`MCP-E-003`]

## Experience / 体验

**EN** — In this draft, the visible experience is bounded to that documented local demonstration. The shared contract can organize the named console states, but this source package does not observe an external system, actual event stream, or user outcome. [`MCP-E-002`, `MCP-E-003`]

**中文** — 在本草案中，可见体验仅限于该文档化本地演示。共享合约可以组织已命名的控制台状态，但本来源包不观察外部系统、实际事件流或用户结果。[`MCP-E-002`、`MCP-E-003`]

## Discovery / 发现

**EN** — The README separates current Local Mock documentation from a future remote adapter: it says the same UI can later use that adapter without page-component changes. Remote environment settings and an integration guide describe preparation, not a reviewed connected system. [`MCP-E-004`, `MCP-E-005`]

**中文** — README 将当前 Local Mock 文档与 future remote adapter 区分开来：它表示同一 UI 日后可使用该 adapter，且无需修改页面组件。remote 环境设置与集成指南描述的是准备工作，而不是已审阅的连接系统。[`MCP-E-004`、`MCP-E-005`]

## Next Unknown / 下一未知

**EN** — The next research question is what evidence would be needed to evaluate a remote integration separately from the Local Mock demonstration: endpoint behavior, authentication constraints, event delivery, and result handling would need their own review.

**中文** — 下一项研究问题是：若要将 remote 集成与 Local Mock 演示分开评估，需要何种证据？端点行为、认证约束、事件传递与结果处理都需要独立审阅。

## Boundary note / 边界说明

**EN** — This bilingual draft preserves the same factual boundary in both languages. It is a source-bounded local demonstration narrative, not evidence of an externally connected system, customer outcome, deployment state, or reliability measure.

**中文** — 本双语草案在两种语言中保持相同事实边界。它是一份受来源限制的本地演示叙事，而非外部连接系统、客户结果、部署状态或可靠性度量的证据。
