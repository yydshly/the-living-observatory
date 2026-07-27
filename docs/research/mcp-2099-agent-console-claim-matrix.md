# OH-05 MCP 2099 Agent Console Claim Matrix / 主张矩阵

## Source authority / 来源权限

| Source / 来源 | Authority / 权限 |
| --- | --- |
| [`MCP-README` at `2c9a399513b00e5c250e8e363207af97538d4c6b`](https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md) | Validates only the README’s documented frontend and adapter framing. 仅验证 README 的前端与 adapter 文档表述。 |

## Claims / 主张

| Claim ID / 主张 ID | English claim / 英文主张 | 中文主张 | Source and status / 来源与状态 | Boundary / 边界 |
| --- | --- | --- | --- | --- |
| `MCP-C-001` | MCP 2099 is documented as a cinematic React/WebGL console for a generic Agent Platform. | MCP 2099 被文档描述为面向通用 Agent Platform 的电影感 React/WebGL 控制台。 | `MCP-README` — Confirmed / 已确认 | Documentation framing only; no independent interface execution was performed. 仅为文档定位；未执行独立界面验证。 |
| `MCP-C-002` | The shared Agent Platform contract is documented as the driver for profiles, task input, approvals, queue, runtime events, results, and history. | shared Agent Platform contract 被文档说明为 profiles、任务输入、审批、队列、runtime events、结果与历史的驱动层。 | `MCP-README` — Confirmed / 已确认 | A documented model does not prove that those flows were observed. 文档模型不证明这些流程已被观察。 |
| `MCP-C-003` | The current documented local demonstration uses the Local Mock adapter and `local-mock` default transport. | 当前文档化的本地演示使用 Local Mock adapter 与 `local-mock` 默认 transport。 | `MCP-README` — Confirmed / 已确认 | This supports a local demonstration description only. 这仅支持本地演示描述。 |
| `MCP-C-004` | The README’s current frontend baseline lists task dispatch, approval, pause/resume, cancellation, queue, result, history, export, and Local Mock scenario flows. | README 的当前 frontend baseline 列出了任务派发、审批、暂停/恢复、取消、队列、结果、历史、导出与 Local Mock 场景流程。 | `MCP-README` — Partial / 部分确认 | The inventory is directly documented, but this review did not independently execute each listed flow; it is not a functional-completeness claim. 该清单由文档直接记录，但本审阅未独立执行每项流程；它不是功能完整性主张。 |
| `MCP-C-005` | A future remote adapter is described as a way for the same UI to later connect without page-component changes. | future remote adapter 被描述为同一 UI 日后可在不修改页面组件的情况下连接的方式。 | `MCP-README` — Hypothesis / 假设 | It is forward-looking wording and must not be presented as a current capability. 这是前瞻性表述，不能被表述为当前能力。 |
| `MCP-C-006` | Remote environment variables and an integration guide establish a future integration question. | remote 环境变量与集成指南建立了一个未来集成问题。 | `MCP-README` — Not verified / 未验证 | No connected remote endpoint, authentication exchange, or service outcome was reviewed. 未审阅已连接远端端点、认证交换或服务结果。 |
| `MCP-C-007` | The README’s Local Mock and future remote adapter statements have distinct evidence status. | README 中的 Local Mock 与 future remote adapter 陈述具有不同的证据状态。 | Boundary / 边界 — Confirmed / 已确认 | Local Mock is documented as current; remote integration remains Hypothesis or Not verified. Local Mock 被文档标为当前状态；远端集成仍为 Hypothesis 或 Not verified。 |

## Excluded claim classes / 排除的主张类别

No statement in this package establishes a connected service, observed runtime-event delivery, customer adoption, business roll-out, or reliability result. Neither locale transfers a documentation statement into a present-tense external capability. 本包不建立已连接服务、已观察 runtime-event 传递、客户采用、业务上线或可靠性结果。两种语言均不将文档陈述转化为现在时的外部能力。
