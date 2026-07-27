# OH-04 Video Capability Lab Claim Matrix / 主张矩阵

## Source authority / 来源权限

| Source / 来源                                                                                                                                                                                     | Authority / 权限                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary source / 主要来源: [`VCL-P-README` at `edd3c22d777c32fd67c4028483297c31995e0a3b`](https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md)     | Validates Video Capability Lab’s capability-research framing and its documented route and API states / 验证 Video Capability Lab 的能力研究定位及其文档中的路线和 API 状态。 |
| Supporting source / 支持来源: [`VCL-S-README` at `c03f0fcf8c841b8806ce6b3b212b825469bdef3a`](https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md) | Validates only that repository’s documented sample pipeline and output boundary / 仅验证该仓库文档中的示例流水线和输出边界。                                                 |

## Claims / 主张

| Claim ID / 主张 ID | English claim / 英文主张                                                                                          | 中文主张                                                                                 | Source and status / 来源与状态                                                       | Boundary / 边界                                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `VCL-C-001`        | Video Capability Lab is documented as a platform for validating video-generation capabilities.                    | Video Capability Lab 被文档定位为验证视频生成能力的平台。                                | Primary source / 主要来源 — Confirmed / 已确认                                       | This is capability-research framing, not a delivery or quality claim / 这是能力研究定位，而非交付或质量主张。                           |
| `VCL-C-002`        | The primary README documents eight methods with explicit **Real**, **Manual**, **Mock**, and **Reserved** labels. | 主要 README 为八种方法记录了明确的 **Real**、**Manual**、**Mock** 和 **Reserved** 标签。 | Primary source / 主要来源 — Confirmed / 已确认                                       | Labels are documented states, not evidence that every route produces the same result / 标签是文档状态，不是每条路线产生相同结果的证据。 |
| `VCL-C-003`        | The primary README documents lab, test-case, method, experiment, comparison, benchmark, and advice routes.        | 主要 README 记录了实验室、测试用例、方法、实验、对比、基准和建议路由。                   | Primary source / 主要来源 — Confirmed as documentation / 已确认（文档层面）          | Route documentation does not assert uniform implementation behavior / 路由文档不主张统一的实现行为。                                    |
| `VCL-C-004`        | Under the stated FFmpeg condition, `local_frame_compose` can produce a real MP4.                                  | 在 README 所述 FFmpeg 条件下，`local_frame_compose` 可产出真实 MP4。                     | Primary source / 主要来源 — Confirmed / 已确认                                       | This is a route-specific condition, not a general output claim / 这是路线特定条件，不是普遍输出主张。                                   |
| `VCL-C-005`        | The supporting repository documents a sample command that runs to `output.mp4`.                                   | 支持仓库记录了一个可运行至 `output.mp4` 的示例命令。                                     | Supporting source / 支持来源 — Confirmed for that repository only / 仅对该仓库已确认 | It cannot substantiate an unqualified Video Capability Lab claim / 不能支持对 Video Capability Lab 的无条件主张。                       |
| `VCL-C-006`        | The supporting repository’s sample output boundary includes `render_ir.json`, `animation.html`, and `output.mp4`. | 支持仓库的示例输出边界包括 `render_ir.json`、`animation.html` 和 `output.mp4`。          | Supporting source / 支持来源 — Confirmed for that repository only / 仅对该仓库已确认 | No primary-repository implementation is inferred / 不推断主要仓库的实现。                                                               |
| `VCL-C-007`        | No source in this package establishes a general release-quality outcome.                                          | 本证据包中的任何来源均未建立普遍的发布质量结果。                                         | Boundary / 边界 — Not verified / 未验证                                              | Keep evaluation language research-bounded / 评价语言保持在研究边界内。                                                                  |

## Excluded capabilities / 排除能力

The following list is explicitly attributed only to the supporting source / 以下列表仅明确归属于支持来源：[`VCL-S-README` at `c03f0fcf8c841b8806ce6b3b212b825469bdef3a`](https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md).

| Excluded from the supporting repository / 支持仓库当前排除项 | Boundary / 边界                                                                                                                                                 |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Real-news fetching / 真实新闻抓取                            | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| LLM calls / LLM 调用                                         | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| IR schema runtime validation / IR schema 运行时校验          | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| TTS / TTS                                                    | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| Digital humans / 数字人                                      | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| Multiple news items and multiple topics / 多新闻和多主题     | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |
| Remotion / Remotion                                          | Excluded from the supporting repository’s current scope; no claim is transferred to the primary source / 排除在支持仓库当前范围之外；不向主要来源转移任何主张。 |

## Non-transfer rule / 不转移规则

Supporting-source evidence is not used to substantiate an unqualified primary-source claim. The English and Chinese statements above have the same source assignment and factual boundary.

支持来源证据不用于支持无条件的主要来源主张。以上英文和中文陈述具有相同的来源归属与事实边界。
