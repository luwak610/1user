# Candidate Pool Entry Prompt

## 用途

当一条内容已经被判断为：

- `进入候选池等待验证`

就用这份提示词，把它整理成适合写入 Obsidian 候选池的正式条目。

目标位置：

- `H:\Knowledge\MainVault\MainVault\30_projects\00_candidate_pool\`

目标模板：

- `H:\Knowledge\MainVault\MainVault\99_templates\candidate_pool_item.md`

## 提示词

```text
请把下面这条内容整理成一条适合写入 Obsidian 候选池的正式条目。

背景：
- 这条内容已经被判断为“进入候选池等待验证”
- 它还不是稳定知识
- 它还不能直接进入正式系统
- 目标是低成本保留其价值，并为后续验证提供清晰抓手

请严格按下面结构输出，不要省略模块，不要写成长文，不要复述太多原内容。

【标题】
给出一个清晰、短、可检索的标题。

【frontmatter】
请输出一段 YAML，至少包含：
- title
- status: candidate
- updated_at
- candidate_type
- source_channel
- source_ref
- priority
- verification_state: pending
- system_target
- monetization_target
- environment_fit
- final_decision: candidate_pool
- tags

【一句话判断】
一句话说清这条内容为什么值得保留。

【为什么进入候选池】
只写最核心原因。

【内容归类】
从下面几类里选最贴近的一类或两类：
- 工具/产品
- 方法论
- 工作流
- 信息线索
- 教程/操作方案
- 趋势判断
- 噪音/营销内容

【当前价值判断】
从下面三类中选一个：
- 高价值
- 可观察
- 低优先级

并用一句话说明原因。

【环境匹配度】
输出：
- 高匹配 / 中匹配 / 低匹配
- 最关键的不匹配点

【需要验证什么】
列出 3 条以内最关键的验证问题。

【最值得检索的关键词】
列出 3-8 个关键词。

【变现映射】
只输出：
- 最可能的变现类型
- 最短变现路径

【建议系统落点】
明确说明它未来验证通过后，更可能进入：
- `10_distilled`
- `30_projects`
- 工具箱
- OpenWork 候选流程
- Codex 待实现事项

【下一步最小动作】
只给 1 个具体动作。

要求：
- 不要只复述原始内容
- 重点是生成一个“可验证、可行动、可归档”的候选条目
- 输出应该让我几乎可以直接贴进 Obsidian

下面是待处理内容：
[粘贴内容]
```

## 推荐使用时机

在下面这类情况使用：

- 你已经做完总判断
- 最终结论是“进入候选池等待验证”
- 你想把结果快速落到 Obsidian

## 推荐搭配

推荐先跑：

- `ai-company-content-router`

再跑：

- 这份 `candidate-pool-entry-prompt`

## 目标效果

最终产物应该能直接映射到这个模板：

- `99_templates/candidate_pool_item.md`
