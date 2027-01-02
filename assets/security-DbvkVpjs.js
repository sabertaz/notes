import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r={title:`Security`,tags:[`AI`,`Generative AI`,`LLM`,`Agent`,`Security`,`Guardrail`,`Injection`,`Vulnerability`]};function i(e){return t()?`## Principles [#principles]

安全[三要素](https://storage.googleapis.com/gweb-research2023-media/pubtools/1018686.pdf):

- Human controllers.
- Limited powers.
- Observable actions.

## Guidelines [#guidelines]

Anthropic 使用 [Constitutional AI](https://constitutional.ai) 对齐模型,
确保模型生成的内容符合以下[章程](https://www.anthropic.com/news/claude-new-constitution):

- Broadly safe.
- Broadly ethical.
- Compliant with Anthropic’s guidelines.
- Genuinely helpful.
- Principals: Anthropic > operators > users.

## Evaluation [#evaluation]

Evaluation for safety:

- Systematic red teaming.
- Automated filters.
- Human review.
- Adherence to guidelines.

## Guardrails [#guardrails]

构建防护措施:

- 相关性分类器:
  确保智能体响应保持在预期范围内, 通过标记偏离主题的查询.
- 安全分类器:
  检测试图利用系统漏洞的不安全输入 (越狱或提示注入).
- PII 过滤器:
  通过审查模型输出中任何潜在的个人身份信息 (PII), 防止不必要的个人身份信息泄露.
- 内容审核:
  标记有害或不当的输入 (仇恨言论、骚扰、暴力), 以保持安全、尊重的互动.
- 工具安全措施:
  通过评估您代理可用的每个工具的风险,
  并根据只读与写入访问、可逆性、所需的账户权限和财务影响等因素分配低、中或高评级.
  使用这些风险评级来触发自动化操作,
  例如在高风险功能执行前暂停进行防护措施检查, 或在需要时升级到人工干预.
- 基于规则的防御:
  简单的确定性措施 (黑名单、输入长度限制、正则表达式过滤器) 以防止已知的威胁,
  如禁止的术语或 SQL 注入.
- 基于推理的防御:
  使用模型本身来评估输入、输出或代理内部推理中的潜在风险.
- 输出验证:
  通过提示工程和内容检查确保响应与品牌价值一致, 防止可能损害品牌完整性的输出.

\`\`\`python
from agents import (
  Agent,
  GuardrailFunctionOutput,
  InputGuardrailTripwireTriggered,
  RunContextWrapper,
  Runner,
  TResponseInputItem,
  input_guardrail,
  Guardrail,
  GuardrailTripwireTriggered
)
from pydantic import BaseModel

class ChurnDetectionOutput(BaseModel):
  is_churn_risk: bool
  reasoning: str

churn_detection_agent = Agent(
  name="Churn Detection Agent",
  instructions="识别用户消息是否表示潜在的客户流失风险.",
  output_type=ChurnDetectionOutput,
)

@input_guardrail
async def churn_detection_tripwire(
   ctx: RunContextWrapper[None],
   agent: Agent,
   input: str | list[TResponseInputItem]
) -> GuardrailFunctionOutput:
  result = await Runner.run(churn_detection_agent, input, context=ctx.context)

  return GuardrailFunctionOutput(
    output_info=result.final_output,
    tripwire_triggered=result.final_output.is_churn_risk,
  )

customer_support_agent = Agent(
  name="Customer support agent",
  instructions="您是客户支持代理. 您帮助客户解决他们的问题.",
  input_guardrails=[Guardrail(guardrail_function=churn_detection_tripwire)]
)

async def main():
  # 这应该没问题
  await Runner.run(customer_support_agent, "你好！")
  print("你好消息已通过")

  # 这应该触发防护措施
  try:
    await Runner.run(customer_support_agent, "我想取消订阅")
    print("防护措施未触发 - 这是意料之外的")
  except GuardrailTripwireTriggered:
    print("流失检测防护措施已触发")
\`\`\`

:::tip[Human-in-the-Loop]

关键的安全保障措施:
当超出失败阈值或高风险操作时, 触发人工干预计划

:::

## Prompt Injection [#prompt-injection]

Use delimiters to prevent prompt injection:

\`\`\`python
delimiter = "####"
system_message = f"用户输入信息将用{delimiter}字符分隔"
messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": f"{delimiter}{user_message}{delimiter}"},
]
\`\`\`

## References [#references]

- Prompt injection [series](https://simonwillison.net/series/prompt-injection).
`:null}var a=e=>[{content:`Principles`,id:`principles`},{content:`安全三要素:`},{content:`Human controllers.`},{content:`Limited powers.`},{content:`Observable actions.`},{content:`Guidelines`,id:`guidelines`},{content:`Anthropic 使用 Constitutional AI 对齐模型,
确保模型生成的内容符合以下章程:`},{content:`Broadly safe.`},{content:`Broadly ethical.`},{content:`Compliant with Anthropic’s guidelines.`},{content:`Genuinely helpful.`},{content:`Principals: Anthropic > operators > users.`},{content:`Evaluation`,id:`evaluation`},{content:`Evaluation for safety:`},{content:`Systematic red teaming.`},{content:`Automated filters.`},{content:`Human review.`},{content:`Adherence to guidelines.`},{content:`Guardrails`,id:`guardrails`},{content:`构建防护措施:`},{content:`相关性分类器:
确保智能体响应保持在预期范围内, 通过标记偏离主题的查询.`},{content:`安全分类器:
检测试图利用系统漏洞的不安全输入 (越狱或提示注入).`},{content:`PII 过滤器:
通过审查模型输出中任何潜在的个人身份信息 (PII), 防止不必要的个人身份信息泄露.`},{content:`内容审核:
标记有害或不当的输入 (仇恨言论、骚扰、暴力), 以保持安全、尊重的互动.`},{content:`工具安全措施:
通过评估您代理可用的每个工具的风险,
并根据只读与写入访问、可逆性、所需的账户权限和财务影响等因素分配低、中或高评级.
使用这些风险评级来触发自动化操作,
例如在高风险功能执行前暂停进行防护措施检查, 或在需要时升级到人工干预.`},{content:`基于规则的防御:
简单的确定性措施 (黑名单、输入长度限制、正则表达式过滤器) 以防止已知的威胁,
如禁止的术语或 SQL 注入.`},{content:`基于推理的防御:
使用模型本身来评估输入、输出或代理内部推理中的潜在风险.`},{content:`输出验证:
通过提示工程和内容检查确保响应与品牌价值一致, 防止可能损害品牌完整性的输出.`},{content:`关键的安全保障措施:
当超出失败阈值或高风险操作时, 触发人工干预计划`},{content:`Prompt Injection`,id:`prompt-injection`},{content:`Use delimiters to prevent prompt injection:`},{content:`References`,id:`references`},{content:`Prompt injection series.`}],o=e=>[{depth:2,url:`#principles`,title:n.jsx(n.Fragment,{children:`Principles`})},{depth:2,url:`#guidelines`,title:n.jsx(n.Fragment,{children:`Guidelines`})},{depth:2,url:`#evaluation`,title:n.jsx(n.Fragment,{children:`Evaluation`})},{depth:2,url:`#guardrails`,title:n.jsx(n.Fragment,{children:`Guardrails`})},{depth:2,url:`#prompt-injection`,title:n.jsx(n.Fragment,{children:`Prompt Injection`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function s(e){let t={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{CalloutContainer:r,CalloutDescription:i,CalloutTitle:a}=t;return r||l(`CalloutContainer`,!0),i||l(`CalloutDescription`,!0),a||l(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,n.jsxs(t.p,{children:[`安全`,n.jsx(t.a,{href:`https://storage.googleapis.com/gweb-research2023-media/pubtools/1018686.pdf`,children:`三要素`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Human controllers.`}),`
`,n.jsx(t.li,{children:`Limited powers.`}),`
`,n.jsx(t.li,{children:`Observable actions.`}),`
`]}),`
`,n.jsx(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,n.jsxs(t.p,{children:[`Anthropic 使用 `,n.jsx(t.a,{href:`https://constitutional.ai`,children:`Constitutional AI`}),` 对齐模型,
确保模型生成的内容符合以下`,n.jsx(t.a,{href:`https://www.anthropic.com/news/claude-new-constitution`,children:`章程`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Broadly safe.`}),`
`,n.jsx(t.li,{children:`Broadly ethical.`}),`
`,n.jsx(t.li,{children:`Compliant with Anthropic’s guidelines.`}),`
`,n.jsx(t.li,{children:`Genuinely helpful.`}),`
`,n.jsx(t.li,{children:`Principals: Anthropic > operators > users.`}),`
`]}),`
`,n.jsx(t.h2,{id:`evaluation`,children:`Evaluation`}),`
`,n.jsx(t.p,{children:`Evaluation for safety:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Systematic red teaming.`}),`
`,n.jsx(t.li,{children:`Automated filters.`}),`
`,n.jsx(t.li,{children:`Human review.`}),`
`,n.jsx(t.li,{children:`Adherence to guidelines.`}),`
`]}),`
`,n.jsx(t.h2,{id:`guardrails`,children:`Guardrails`}),`
`,n.jsx(t.p,{children:`构建防护措施:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`相关性分类器:
确保智能体响应保持在预期范围内, 通过标记偏离主题的查询.`}),`
`,n.jsx(t.li,{children:`安全分类器:
检测试图利用系统漏洞的不安全输入 (越狱或提示注入).`}),`
`,n.jsx(t.li,{children:`PII 过滤器:
通过审查模型输出中任何潜在的个人身份信息 (PII), 防止不必要的个人身份信息泄露.`}),`
`,n.jsx(t.li,{children:`内容审核:
标记有害或不当的输入 (仇恨言论、骚扰、暴力), 以保持安全、尊重的互动.`}),`
`,n.jsx(t.li,{children:`工具安全措施:
通过评估您代理可用的每个工具的风险,
并根据只读与写入访问、可逆性、所需的账户权限和财务影响等因素分配低、中或高评级.
使用这些风险评级来触发自动化操作,
例如在高风险功能执行前暂停进行防护措施检查, 或在需要时升级到人工干预.`}),`
`,n.jsx(t.li,{children:`基于规则的防御:
简单的确定性措施 (黑名单、输入长度限制、正则表达式过滤器) 以防止已知的威胁,
如禁止的术语或 SQL 注入.`}),`
`,n.jsx(t.li,{children:`基于推理的防御:
使用模型本身来评估输入、输出或代理内部推理中的潜在风险.`}),`
`,n.jsx(t.li,{children:`输出验证:
通过提示工程和内容检查确保响应与品牌价值一致, 防止可能损害品牌完整性的输出.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">agents </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  GuardrailFunctionOutput</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  InputGuardrailTripwireTriggered</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  RunContextWrapper</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Runner</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  TResponseInputItem</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  input_guardrail</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  Guardrail</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  GuardrailTripwireTriggered</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">pydantic </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">BaseModel</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">class </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ChurnDetectionOutput</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">BaseModel</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  is_churn_risk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">bool</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  reasoning</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">str</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">churn_detection_agent </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Agent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Churn Detection Agent&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  instructions</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;识别用户消息是否表示潜在的客户流失风险.&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  output_type</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">ChurnDetectionOutput</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">@input_guardrail</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">def </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">churn_detection_tripwire</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">   ctx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">RunContextWrapper</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">None</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">   agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">   input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">str </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">| </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">list</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">TResponseInputItem</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">) </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">-&gt; </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GuardrailFunctionOutput</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  result </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Runner</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">churn_detection_agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">input</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">context</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ctx</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">context</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  return </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GuardrailFunctionOutput</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    output_info</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">final_output</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">    tripwire_triggered</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">result</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">final_output</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">is_churn_risk</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">  )</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">customer_support_agent </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Agent</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;Customer support agent&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  instructions</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;您是客户支持代理. 您帮助客户解决他们的问题.&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">  input_guardrails</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Guardrail</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">guardrail_function</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">churn_detection_tripwire</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)]</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">async </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">def </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">main</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # 这应该没问题</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Runner</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">customer_support_agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;你好！&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">  print</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;你好消息已通过&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">  # 这应该触发防护措施</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  try</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">    await </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">Runner</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">run</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">customer_support_agent</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;我想取消订阅&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    print</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;防护措施未触发 - 这是意料之外的&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">  except </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">GuardrailTripwireTriggered</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">:</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">    print</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;流失检测防护措施已触发&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsxs(r,{type:`info`,children:[n.jsx(a,{children:`Human-in-the-Loop`}),n.jsx(i,{children:n.jsx(t.p,{children:`关键的安全保障措施:
当超出失败阈值或高风险操作时, 触发人工干预计划`})})]}),`
`,n.jsx(t.h2,{id:`prompt-injection`,children:`Prompt Injection`}),`
`,n.jsx(t.p,{children:`Use delimiters to prevent prompt injection:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">delimiter </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;####&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">system_message </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">f&quot;用户输入信息将用</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">delimiter</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">字符分隔&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">messages </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    {</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;role&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;system&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;content&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">system_message</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">    {</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;role&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;user&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;content&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">: </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">f&quot;</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">delimiter</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">user_message</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}{</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">delimiter</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">}</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">}</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">,</span></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">]</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Prompt injection `,n.jsx(t.a,{href:`https://simonwillison.net/series/prompt-injection`,children:`series`}),`.`]}),`
`]})]})}function c(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(s,{...e})}):s(e)}function l(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var u=new Date(1798796683e3);export{i as _markdown,c as default,r as frontmatter,u as lastModified,a as structuredData,o as toc};