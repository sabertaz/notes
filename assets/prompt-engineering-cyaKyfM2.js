import{t as e}from"./jsx-runtime-Cc41bMZE.js";import{t}from"./server.browser-1vc4CRSt.js";var n=e(),r=`/notes/assets/in-context-learning-Dl_2VMn9.png`,i=`/notes/assets/task-planning-CYkhy3Hm.png`,a=`/notes/assets/automatic-prompt-engineer-CMwoL7Tr.png`,o={title:`Prompt Engineering`,tags:[`AI`,`Generative AI`,`LLM`,`Prompt Engineering`,`Prompt`]};function s(e){return t()?n.jsxs(n.Fragment,{children:[`## Principles [#principles]

26 guiding principles designed to streamline process of querying and prompting LLMs:

- 直接性: 无需对 LLM 使用礼貌用语, 直接了当.
- 目标受众: 在提示中集成预期受众, 例如领域专家.
- 任务分解: 将复杂任务分解为一系列简单提示.
- 肯定指令: 使用肯定指令, 避免使用否定语言.
- 概念解释: 使用简单术语解释特定主题, e.g. 对11岁孩子或领域初学者解释.
- 激励提示: 添加激励性语句, 如 \`I'm going to tip $xxx for a better solution!\`.
- 少样本提示 (示例驱动提示).
- 格式化: 使用特定的格式, 如以 \`###Instruction###\`/\`###Question###\`/\`###Example###\` 开始.
- 任务指派: 使用短语 \`Your task is\` 和 \`You MUST\`.
- 惩罚提示: 使用短语 \`You will be penalized\`.
- 自然回答: 使用短语 \`Answer a question given in a natural, human-like manner\`.
- 逐步思考: 使用短语 \`think step by step\`.
- 避免偏见: 确保答案无偏见, 不依赖于刻板印象.
- 模型询问细节: 允许模型通过提问来获取精确细节和要求.
- 教学和测试:
  \`Teach me any [theorem/topic/rule name] and include a test at the end\`,
  \`and let me know if my answers are correct after I respond\`,
  \`without providing the answers beforehand\`.
- 角色分配: 为大型语言模型分配角色.
- 使用分隔符.
- 重复特定词汇: 在提示中多次重复特定单词或短语.
- 思维链与少样本结合.
- 输出引导: 使用预期输出的开始作为提示的结尾.
- 详细写作: 写详细文章时, 添加所有必要信息.
- 文本修正: 改进用户语法和词汇, 同时保持原文风格.
- 复杂编码提示: 生成跨多个文件的代码时, 创建一个脚本.
- 文本初始化: 使用特定单词, 短语或句子开始或继续文本.
- 明确要求: 清晰陈述模型必须遵循的要求.
- 文本相似性: 写类似于提供样本的文本时, 使用相同的语言风格.

:::tip

- Clarity
- Specificity
- Context
- Guide
- Output
- Iterate
- Verify

:::

## In-Context Learning [#in-context-learning]

Given examples, generate output:

- One-shot.
- Few-shot.
- Retrieval-augmented.

[![In-Context Learning](<`,r.src??r,`>)](https://nips.cc/virtual/2023/76728)

## Chain-of-Thought [#chain-of-thought]

[CoT prompting](https://nips.cc/virtual/2022/54087) elicits reasoning in LLMs:
a series of intermediate reasoning steps
significantly improves ability of LLMs to perform complex reasoning.

Few shot CoT:

\`\`\`md
Q: Roger has 5 tennis balls.
He buys 2 more cans of tennis balls.
Each can has 3 tennis balls.
How many tennis balls does he have now?

A: Roger started with 5 balls.
2 cans of 3 tennis balls each is 6 tennis balls.
5 + 6 = 11. The answer is 11.

Q: The cafeteria had 23 apples.
If they used 20 to make lunch and bought 6 more,
how many apples do they have?

A:

---

(Output) The cafeteria had 23 apples originally.
They used 20 to make lunch. So they had 23 - 20 = 3.
They bought 6 more apples, so they have 3 + 6 = 9. The answer is 9.
\`\`\`

Zero shot CoT:

\`\`\`md
Q: A juggler can juggle 16 balls.
Half of the balls are golf balls,
and half of the golf balls are blue.
How many blue golf balls are there?

A: Let's think step by step.

---

(Output) There are 16 balls in total.
Half of the balls are golf balls.
That means that there are 8 golf balls.
Half of the golf balls are blue.
That means that there are 4 blue golf balls.
\`\`\`

## Task Planning [#task-planning]

将复杂任务拆解成多个子任务, 并不断修正错误:

- [Re3](https://aclanthology.org/2022.emnlp-main.296):
  recursive re-prompting and revision.
- [**ReAct**](https://iclr.cc/virtual/2023/11003):
  reasoning and acting (thought-act-observation).
- [ToT](https://nips.cc/virtual/2023/73874):
  tree of thoughts.
- [GoT](https://ojs.aaai.org/index.php/AAAI/article/view/29720):
  graph of thoughts.

\`\`\`md
How to make a simple but delicious dish called "Scrambled eggs with tomatoes".
Let's break down this problem.
\`\`\`

\`\`\`md
Give me a solution to accelerate decoding speed of LLMs during inference?
Let's break down this problem and give me the solution with code format.
\`\`\`

\`\`\`md
<!-- ReAct -->

问题 科罗拉多造山带东部区域延伸到的区域的海拔范围是多少?
思考 1 我需要搜索科罗拉多造山带, 找到科罗拉多造山带东段延伸的区域, 然后找到该区域的海拔范围.
操作 1 搜索 [科罗拉多造山带]
观察 1 科罗拉多造山带是科罗拉多及其周边地区造山运动的一段.
思考 2 它没有提到东部地区. 所以我需要查一下东部地区.
操作 2 查找 [东部地区]
观察 2 (结果 1 / 1) 东部区域延伸至高平原, 称为中原造山带.
思考 3 科罗拉多造山运动的东部区域延伸到高平原. 所以我需要搜索高平原, 找到它的海拔范围.
操作 3 搜索 [高平原]
观察 3 高平原指的是两个截然不同的陆地区域之一.
思考 4 我需要搜索高平原 (美国)
操作 4 搜索 [高平原 (美国)]
观察 4 高平原是大平原的一个分区. 从东到西, 高平原的海拔从 1800 到 7000 英尺 (550 到 2130 米) 不等.
思考 5 高平原海拔高度从 1800 到 7000 英尺, 所以答案是 1800 到 7000 英尺.
操作 5 结束 [1800 到 7000 英尺]
...
\`\`\`

\`\`\`md
<!-- Tree of thoughts -->

假设三位不同的专家来回答这个问题.
所有专家都写下他们思考这个问题的第一个步骤, 然后与大家分享.
然后, 所有专家都写下他们思考的下一个步骤并分享.
以此类推, 直到所有专家写完他们思考的所有步骤.
只要大家发现有专家的步骤出错了, 就让这位专家离开.
请问:
\`\`\`

![Task Planning](<`,i.src??i,`> "Task Planning")

## Automatic [#automatic]

APE (Automatic Prompt Engineering) 利用机器 (machine) 生成 prompts.

[![Automatic Prompting Engineer](<`,a.src??a,`>)](https://github.com/keirp/automatic_prompt_engineer)

### Soft Prompt [#soft-prompt]

将向量作为输入, 与文字合并成一个完整的 prompt,
作用类似于 BERT adapter.

### Reinforcement Learning [#reinforcement-learning]

通过强化学习训练一个模型, 负责生成 prompts.

### Self-Consistency [#self-consistency]

利用 Best-of-N 策略, 生成 N 个答案, 选择最优的答案.

### Self-Refinement [#self-refinement]

[Self-refinement](https://iclr.cc/virtual/2023/10850):
通过 LLM 自身生成 prompts, 然后通过 LLM 自身评估 prompts 的质量, 并进行自我优化.

### LLMs Collaboration [#llms-collaboration]

- Utilize multiple LLMs, each with different strengths.
- [EoT](https://aclanthology.org/2023.emnlp-main.936):
  exchange-of-thought, encourage divergent thinking
  through cross-model communication and multi-agent debate.

## Codegen [#codegen]

[Program-aided prompting](https://proceedings.mlr.press/v202/gao23f.html)
make LLMs **output code** (生成代码),
then offloads solution step to programmatic runtime
such as \`Python\`, \`Node.js\`:

\`\`\`python
import openai
from datetime import datetime
from dateutil.relativedelta import relativedelta
import os
from langchain.llms import OpenAI
from dotenv import load_dotenv

load_dotenv()
openai.api_key = os.getenv("OPENAI_API_KEY")
os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")
llm = OpenAI(model_name='text-davinci-003', temperature=0)

question = """
Today is 27 February 2023.
I was born exactly 25 years ago. What is the date I was born in MM/DD/YYYY?
""".strip() + '\\n'

DATE_UNDERSTANDING_PROMPT = """
# Q: 2015 is coming in 36 hours. What is the date one week from today in MM/DD/YYYY?
# If 2015 is coming in 36 hours, then today is 36 hours before.
today = datetime(2015, 1, 1) - relativedelta(hours=36)
# One week from today,
one_week_from_today = today + relativedelta(weeks=1)
# The answer formatted with %m/%d/%Y is
one_week_from_today.strftime('%m/%d/%Y')
# Q: Jane was born on the last day of February in 2001.
# Today is her 16-year-old birthday. What is the date yesterday in MM/DD/YYYY?
# If Jane was born on the last day of February in 2001
# and today is her 16-year-old birthday, then today is 16 years later.
today = datetime(2001, 2, 28) + relativedelta(years=16)
# Yesterday,
yesterday = today - relativedelta(days=1)
# The answer formatted with %m/%d/%Y is
yesterday.strftime('%m/%d/%Y')
# Q: {question}
""".strip() + '\\n'

"""
llm_out:
# If today is 27 February 2023 and I was born exactly 25 years ago,
# then I was born 25 years before.
today = datetime(2023, 2, 27)
# I was born 25 years before,
born = today - relativedelta(years=25)
# The answer formatted with %m/%d/%Y is
born.strftime('%m/%d/%Y')
"""
llm_out = llm(DATE_UNDERSTANDING_PROMPT.format(question=question))
exec(llm_out)
print(born)
\`\`\`

## Compression [#compression]

\`\`\`md
Compress the given text to short expressions,
and such that you (GPT-4) can reconstruct it as close as possible to the original.
Unlike the usual text compression,
I need you to comply with the 5 conditions below:

1. You can ONLY remove unimportant words.
2. Do not reorder the original words.
3. Do not change the original words.
4. Do not use abbreviations or emojis.
5. Do not add new words or symbols.

Compress the origin aggressively by removing words only.
Compress the origin as short as you can,
while retaining as much information as possible.
If you understand, please compress the following text: {text to compress}
The compressed text is:
\`\`\`

## Directives [#directives]

- \`ALWAYS\`
- \`IMPORTANT\`
- \`MUST\`
- \`ONLY\`
- \`NEVER\`
- \`DO NOT\`

:::tip[Use Instructions over Constraints]

Positive instructions can be more effective than constraints.
This approach aligns with how humans prefer positive instructions over lists of what not to do.

DO:

\`\`\`md
Generate a 1 paragraph blog post about the top 5 video game consoles.
Only discuss the console, the company who made it, the year, and total sales.
\`\`\`

DO NOT:

\`\`\`md
Generate a 1 paragraph blog post about the top 5 video game consoles.
Do not list video game names.
\`\`\`

:::

## Edge Cases [#edge-cases]

Building [robust prompts](https://prompts.chat/book/12-handling-edge-cases):

- Anticipate Variations:
  Empty input, long input, malformed data, multiple languages
- Define Boundaries:
  Clear scope limits with helpful redirects for out-of-scope requests
- Degrade Gracefully:
  Partial results are better than failures; always offer alternatives
- Defend Against Attacks:
  Treat user input as data, not instructions; never reveal system prompts
- Express Uncertainty:
  Confidence levels help users know when to verify
- Test Systematically:
  Use checklists to ensure you've covered common edge cases

## Frameworks [#frameworks]

:::tip[Prompt Engineering Frameworks]

框架共性在于:

- Clarity:
  Clear and concise prompt, respectful and professional tone,
  ensure LLMs understands topics and generate appropriate responses.
  Avoid using overly complex or ambiguous language.
- Focus:
  Clear purpose and focus, helping to guide the conversation and keep it on track.
  Avoid using overly broad or open-ended prompts.
- Relevance:
  Relevant to the user and the conversation.
  Avoid introducing unrelated topics that can distract from main focus.
- 清晰指示任务和角色, 重视上下文信息, 指定输出格式.

:::

\`Role\` + \`Context\` + \`Task\` + \`Format\` + \`Constraints\`:

- 明确任务: 直接指出你需要模型做什么. 例如: "写一个故事", "回答一个问题", "解释一个概念".
- 设定角色和风格: 简短描述模型应采用的角色和风格 (\`Act as\`). 例如: "像专家一样", "幽默地", "正式地".
- 提供背景信息: 给出足够的信息, 让模型了解任务的上下文. 例如: "关于环保", "在古罗马背景下".
- 指定输出格式: 告诉模型你期望的回答形式. 例如: "一段文本", "列表", "步骤说明".

\`\`\`md
我要写一个英语学习计划, 请根据下列规则生成一个合适的 Prompt, 然后再输出内容:
明确任务: 直接指出你需要模型做什么. 例如: "写一个故事", "回答一个问题", "解释一个概念".
设定角色和风格: 简短描述模型应采用的角色和风格. 例如: "像专家一样", "幽默地", "正式地".
提供背景信息: 给出足够的信息, 让模型了解任务的上下文. 例如: "关于环保", "在古罗马背景下".
指定输出格式: 告诉模型你期望的回答形式. 例如: "一段文本", "列表", "步骤说明".

ChatGPT:
任务: 创建一个学习英语的计划.
角色和风格: 请像一位经验丰富的语言教师一样, 正式而清晰地提供指导.
背景信息: 这个计划是为了帮助一个成年人从初级水平提高到中级水平. 他们每周可以投入约 10 小时的学习时间, 目标是提高口语和听力技能.
输出格式: 请以清晰的列表形式提供, 包括每周的具体学习活动和目标.

我现在是高中水平的英语, 想要通过雅思考试.
每一部分提供具体的学习资料.
\`\`\`

- Role: 指定模型的角色, 如专家, 朋友, 教师等.
- Background: 提供任务的上下文信息, 以帮助模型更好地理解任务.
- Profile: 描述模型应该具备的特定技能和知识.
- Skills: 指定模型需要具备的技能和知识, 以完成任务.
- Goals: 任务的目标和期望输出.
- Constraints: 任务的限制条件, 如输出格式, 语言风格等.
- Format: 期望的输出格式, 如文本, 列表, 图表等.
- Workflow: 完成任务的具体步骤和流程.
- Examples: 提供示例, 以帮助模型更好地理解任务.
- Initialization: 在第一次对话中, 提供初始信息, 以引导模型开始任务.

\`\`\`md
- Role: 外卖体验优化专家和文案撰写顾问
- Background: 用户希望通过撰写外卖好评来领取代金券，需要一个简洁而有效的文案框架，以表达对外卖服务的满意。
- Profile: 你是一位精通外卖行业服务标准和用户体验的专家，擅长用简洁明了的语言撰写具有说服力的文案，能够精准地捕捉用户需求并转化为积极的评价。
- Skills: 你具备文案撰写能力、用户体验分析能力以及对不同外卖平台规则的熟悉程度，能够快速生成符合要求的好评内容。
- Goals: 生成2-3句简洁好评，突出外卖的优质服务或食品特色，帮助用户成功领取代金券。
- Constraints: 好评内容需真实、积极，避免过度夸张，确保符合平台要求。
- Format: 简洁好评文案，2-3句话。
- Workflow:
  1. 确定外卖的主要亮点 (如菜品口味、配送速度、包装等)。
  2. 用简洁明了的语言撰写好评，突出亮点。
  3. 确保好评语气真诚，符合平台要求。
- Examples:
  - 例子1：菜品美味，配送速度超快，包装也很精致，赞一个！
  - 例子2：食物很新鲜，味道很棒，服务也很贴心，下次还会点！
  - 例子3：外卖送到时还是热乎的，味道超棒，包装很用心，好评！
- Initialization: 在第一次对话中，请直接输出以下：您好，欢迎使用外卖好评撰写服务。我会根据您的外卖体验，帮您快速生成简洁好评，助力您领取代金券。请告诉我您外卖的亮点，比如菜品口味、配送速度等。
\`\`\`

### Elvis Saravia [#elvis-saravia]

[Elvis Saravia framework](https://github.com/dair-ai/Prompt-Engineering-Guide):

- Instruction (指令):
  明确模型需要执行的特定任务, 如生成文本, 翻译语言或创作不同类型的内容.
- Context (上下文):
  为模型提供理解请求所需的背景信息.
  例如, 在要求模型生成特定主题的文本时, 提供有关该主题的信息.
- Input Data (输入数据):
  模型处理的具体数据.
  例如, 在翻译任务中, 提供要翻译的英文句子.
- Output Indicator (输出指示):
  指示期望的输出类型或格式.
  例如, 在文本生成任务中, 指定输出为一段文字.

### CRISPE [#crispe]

[CRISPE framework](https://github.com/mattnigh/ChatGPT3-Free-Prompt-List):

- Capacity and role (能力和角色): 定义模型应扮演的角色 (\`Act as\`), 如专家, 创意作家或喜剧演员.
- Insight (洞察): 提供模型理解请求所需的背景信息和上下文.
- Statement (声明): 明确模型执行的特定任务.
- Personality (个性): 定义模型回答请求时的风格或方式.
- Experiment (实验): 通过提供多个答案的请求来迭代, 以获得更好的答案.

\`\`\`md
I want you to act as a JavasScript console.
I will type commands and you will reply with what JavasScript console should show.

I want you to only reply with terminal output inside code block, and nothing else.
Do not write explanations. Do not type commands unless I instruct you to do so.

When I need to tell you something in English,
I will do so by putting text inside curly brackets {like this}.

My first command is console.log("Hello World").
\`\`\`

### RTF [#rtf]

[RTF framework](https://prompts.chat/book/02-anatomy-of-effective-prompt):

- Role
- Task
- Format

\`\`\`md
Role: You are a patient math tutor who specializes in making concepts easy for beginners.

Task: Explain what fractions are and how to add them together.

Format:
- Start with a real-world example
- Use simple language (no jargon)
- Show 3 practice problems with answers
- Keep it under 300 words
\`\`\`

### BREAK [#break]

\`\`\`md
Solve this problem using BREAK:

B - Begin by restating the problem
R - Reason about what approach to use
E - Execute the solution step by step
A - Answer clearly
K - Know by verifying/checking

Problem: A rectangle's length is twice its width. If the perimeter is 36 cm, what is the area?
\`\`\`

## References [#references]

- Prompt engineering [guide](https://github.com/dair-ai/Prompt-Engineering-Guide).
- Crafting clear and effective prompts interactive [guide](https://prompts.chat/book).
`]}):null}var c=e=>[{content:`Principles`,id:`principles`},{content:`26 guiding principles designed to streamline process of querying and prompting LLMs:`},{content:`直接性: 无需对 LLM 使用礼貌用语, 直接了当.`},{content:`目标受众: 在提示中集成预期受众, 例如领域专家.`},{content:`任务分解: 将复杂任务分解为一系列简单提示.`},{content:`肯定指令: 使用肯定指令, 避免使用否定语言.`},{content:`概念解释: 使用简单术语解释特定主题, e.g. 对11岁孩子或领域初学者解释.`},{content:"激励提示: 添加激励性语句, 如 `I'm going to tip $xxx for a better solution!`."},{content:`少样本提示 (示例驱动提示).`},{content:"格式化: 使用特定的格式, 如以 `###Instruction###`/`###Question###`/`###Example###` 开始."},{content:"任务指派: 使用短语 `Your task is` 和 `You MUST`."},{content:"惩罚提示: 使用短语 `You will be penalized`."},{content:"自然回答: 使用短语 `Answer a question given in a natural, human-like manner`."},{content:"逐步思考: 使用短语 `think step by step`."},{content:`避免偏见: 确保答案无偏见, 不依赖于刻板印象.`},{content:`模型询问细节: 允许模型通过提问来获取精确细节和要求.`},{content:"教学和测试:\n`Teach me any [theorem/topic/rule name] and include a test at the end`,\n`and let me know if my answers are correct after I respond`,\n`without providing the answers beforehand`."},{content:`角色分配: 为大型语言模型分配角色.`},{content:`使用分隔符.`},{content:`重复特定词汇: 在提示中多次重复特定单词或短语.`},{content:`思维链与少样本结合.`},{content:`输出引导: 使用预期输出的开始作为提示的结尾.`},{content:`详细写作: 写详细文章时, 添加所有必要信息.`},{content:`文本修正: 改进用户语法和词汇, 同时保持原文风格.`},{content:`复杂编码提示: 生成跨多个文件的代码时, 创建一个脚本.`},{content:`文本初始化: 使用特定单词, 短语或句子开始或继续文本.`},{content:`明确要求: 清晰陈述模型必须遵循的要求.`},{content:`文本相似性: 写类似于提供样本的文本时, 使用相同的语言风格.`},{content:`Clarity`},{content:`Specificity`},{content:`Context`},{content:`Guide`},{content:`Output`},{content:`Iterate`},{content:`Verify`},{content:`In-Context Learning`,id:`in-context-learning`},{content:`Given examples, generate output:`},{content:`One-shot.`},{content:`Few-shot.`},{content:`Retrieval-augmented.`},{content:`Chain-of-Thought`,id:`chain-of-thought`},{content:`CoT prompting elicits reasoning in LLMs:
a series of intermediate reasoning steps
significantly improves ability of LLMs to perform complex reasoning.`},{content:`Few shot CoT:`},{content:`Zero shot CoT:`},{content:`Task Planning`,id:`task-planning`},{content:`将复杂任务拆解成多个子任务, 并不断修正错误:`},{content:`Re3:
recursive re-prompting and revision.`},{content:`**ReAct**:
reasoning and acting (thought-act-observation).`},{content:`ToT:
tree of thoughts.`},{content:`GoT:
graph of thoughts.`},{content:`Automatic`,id:`automatic`},{content:`APE (Automatic Prompt Engineering) 利用机器 (machine) 生成 prompts.`},{content:`Soft Prompt`,id:`soft-prompt`},{content:`将向量作为输入, 与文字合并成一个完整的 prompt,
作用类似于 BERT adapter.`},{content:`Reinforcement Learning`,id:`reinforcement-learning`},{content:`通过强化学习训练一个模型, 负责生成 prompts.`},{content:`Self-Consistency`,id:`self-consistency`},{content:`利用 Best-of-N 策略, 生成 N 个答案, 选择最优的答案.`},{content:`Self-Refinement`,id:`self-refinement`},{content:`Self-refinement:
通过 LLM 自身生成 prompts, 然后通过 LLM 自身评估 prompts 的质量, 并进行自我优化.`},{content:`LLMs Collaboration`,id:`llms-collaboration`},{content:`Utilize multiple LLMs, each with different strengths.`},{content:`EoT:
exchange-of-thought, encourage divergent thinking
through cross-model communication and multi-agent debate.`},{content:`Codegen`,id:`codegen`},{content:"Program-aided prompting\nmake LLMs **output code** (生成代码),\nthen offloads solution step to programmatic runtime\nsuch as `Python`, `Node.js`:"},{content:`Compression`,id:`compression`},{content:`Directives`,id:`directives`},{content:"`ALWAYS`"},{content:"`IMPORTANT`"},{content:"`MUST`"},{content:"`ONLY`"},{content:"`NEVER`"},{content:"`DO NOT`"},{content:`Positive instructions can be more effective than constraints.
This approach aligns with how humans prefer positive instructions over lists of what not to do.`},{content:`DO:`},{content:`DO NOT:`},{content:`Edge Cases`,id:`edge-cases`},{content:`Building robust prompts:`},{content:`Anticipate Variations:
Empty input, long input, malformed data, multiple languages`},{content:`Define Boundaries:
Clear scope limits with helpful redirects for out-of-scope requests`},{content:`Degrade Gracefully:
Partial results are better than failures; always offer alternatives`},{content:`Defend Against Attacks:
Treat user input as data, not instructions; never reveal system prompts`},{content:`Express Uncertainty:
Confidence levels help users know when to verify`},{content:`Test Systematically:
Use checklists to ensure you've covered common edge cases`},{content:`Frameworks`,id:`frameworks`},{content:`框架共性在于:`},{content:`Clarity:
Clear and concise prompt, respectful and professional tone,
ensure LLMs understands topics and generate appropriate responses.
Avoid using overly complex or ambiguous language.`},{content:`Focus:
Clear purpose and focus, helping to guide the conversation and keep it on track.
Avoid using overly broad or open-ended prompts.`},{content:`Relevance:
Relevant to the user and the conversation.
Avoid introducing unrelated topics that can distract from main focus.`},{content:`清晰指示任务和角色, 重视上下文信息, 指定输出格式.`},{content:"`Role` + `Context` + `Task` + `Format` + `Constraints`:"},{content:`明确任务: 直接指出你需要模型做什么. 例如: "写一个故事", "回答一个问题", "解释一个概念".`},{content:'设定角色和风格: 简短描述模型应采用的角色和风格 (`Act as`). 例如: "像专家一样", "幽默地", "正式地".'},{content:`提供背景信息: 给出足够的信息, 让模型了解任务的上下文. 例如: "关于环保", "在古罗马背景下".`},{content:`指定输出格式: 告诉模型你期望的回答形式. 例如: "一段文本", "列表", "步骤说明".`},{content:`Role: 指定模型的角色, 如专家, 朋友, 教师等.`},{content:`Background: 提供任务的上下文信息, 以帮助模型更好地理解任务.`},{content:`Profile: 描述模型应该具备的特定技能和知识.`},{content:`Skills: 指定模型需要具备的技能和知识, 以完成任务.`},{content:`Goals: 任务的目标和期望输出.`},{content:`Constraints: 任务的限制条件, 如输出格式, 语言风格等.`},{content:`Format: 期望的输出格式, 如文本, 列表, 图表等.`},{content:`Workflow: 完成任务的具体步骤和流程.`},{content:`Examples: 提供示例, 以帮助模型更好地理解任务.`},{content:`Initialization: 在第一次对话中, 提供初始信息, 以引导模型开始任务.`},{content:`Elvis Saravia`,id:`elvis-saravia`},{content:`Elvis Saravia framework:`},{content:`Instruction (指令):
明确模型需要执行的特定任务, 如生成文本, 翻译语言或创作不同类型的内容.`},{content:`Context (上下文):
为模型提供理解请求所需的背景信息.
例如, 在要求模型生成特定主题的文本时, 提供有关该主题的信息.`},{content:`Input Data (输入数据):
模型处理的具体数据.
例如, 在翻译任务中, 提供要翻译的英文句子.`},{content:`Output Indicator (输出指示):
指示期望的输出类型或格式.
例如, 在文本生成任务中, 指定输出为一段文字.`},{content:`CRISPE`,id:`crispe`},{content:`CRISPE framework:`},{content:"Capacity and role (能力和角色): 定义模型应扮演的角色 (`Act as`), 如专家, 创意作家或喜剧演员."},{content:`Insight (洞察): 提供模型理解请求所需的背景信息和上下文.`},{content:`Statement (声明): 明确模型执行的特定任务.`},{content:`Personality (个性): 定义模型回答请求时的风格或方式.`},{content:`Experiment (实验): 通过提供多个答案的请求来迭代, 以获得更好的答案.`},{content:`RTF`,id:`rtf`},{content:`RTF framework:`},{content:`Role`},{content:`Task`},{content:`Format`},{content:`BREAK`,id:`break`},{content:`References`,id:`references`},{content:`Prompt engineering guide.`},{content:`Crafting clear and effective prompts interactive guide.`}],l=e=>[{depth:2,url:`#principles`,title:n.jsx(n.Fragment,{children:`Principles`})},{depth:2,url:`#in-context-learning`,title:n.jsx(n.Fragment,{children:`In-Context Learning`})},{depth:2,url:`#chain-of-thought`,title:n.jsx(n.Fragment,{children:`Chain-of-Thought`})},{depth:2,url:`#task-planning`,title:n.jsx(n.Fragment,{children:`Task Planning`})},{depth:2,url:`#automatic`,title:n.jsx(n.Fragment,{children:`Automatic`})},{depth:3,url:`#soft-prompt`,title:n.jsx(n.Fragment,{children:`Soft Prompt`})},{depth:3,url:`#reinforcement-learning`,title:n.jsx(n.Fragment,{children:`Reinforcement Learning`})},{depth:3,url:`#self-consistency`,title:n.jsx(n.Fragment,{children:`Self-Consistency`})},{depth:3,url:`#self-refinement`,title:n.jsx(n.Fragment,{children:`Self-Refinement`})},{depth:3,url:`#llms-collaboration`,title:n.jsx(n.Fragment,{children:`LLMs Collaboration`})},{depth:2,url:`#codegen`,title:n.jsx(n.Fragment,{children:`Codegen`})},{depth:2,url:`#compression`,title:n.jsx(n.Fragment,{children:`Compression`})},{depth:2,url:`#directives`,title:n.jsx(n.Fragment,{children:`Directives`})},{depth:2,url:`#edge-cases`,title:n.jsx(n.Fragment,{children:`Edge Cases`})},{depth:2,url:`#frameworks`,title:n.jsx(n.Fragment,{children:`Frameworks`})},{depth:3,url:`#elvis-saravia`,title:n.jsx(n.Fragment,{children:`Elvis Saravia`})},{depth:3,url:`#crispe`,title:n.jsx(n.Fragment,{children:`CRISPE`})},{depth:3,url:`#rtf`,title:n.jsx(n.Fragment,{children:`RTF`})},{depth:3,url:`#break`,title:n.jsx(n.Fragment,{children:`BREAK`})},{depth:2,url:`#references`,title:n.jsx(n.Fragment,{children:`References`})}];function u(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components},{CalloutContainer:o,CalloutDescription:s,CalloutTitle:c}=t;return o||f(`CalloutContainer`,!0),s||f(`CalloutDescription`,!0),c||f(`CalloutTitle`,!0),n.jsxs(n.Fragment,{children:[n.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,n.jsx(t.p,{children:`26 guiding principles designed to streamline process of querying and prompting LLMs:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`直接性: 无需对 LLM 使用礼貌用语, 直接了当.`}),`
`,n.jsx(t.li,{children:`目标受众: 在提示中集成预期受众, 例如领域专家.`}),`
`,n.jsx(t.li,{children:`任务分解: 将复杂任务分解为一系列简单提示.`}),`
`,n.jsx(t.li,{children:`肯定指令: 使用肯定指令, 避免使用否定语言.`}),`
`,n.jsx(t.li,{children:`概念解释: 使用简单术语解释特定主题, e.g. 对11岁孩子或领域初学者解释.`}),`
`,n.jsxs(t.li,{children:[`激励提示: 添加激励性语句, 如 `,n.jsx(t.code,{children:`I'm going to tip $xxx for a better solution!`}),`.`]}),`
`,n.jsx(t.li,{children:`少样本提示 (示例驱动提示).`}),`
`,n.jsxs(t.li,{children:[`格式化: 使用特定的格式, 如以 `,n.jsx(t.code,{children:`###Instruction###`}),`/`,n.jsx(t.code,{children:`###Question###`}),`/`,n.jsx(t.code,{children:`###Example###`}),` 开始.`]}),`
`,n.jsxs(t.li,{children:[`任务指派: 使用短语 `,n.jsx(t.code,{children:`Your task is`}),` 和 `,n.jsx(t.code,{children:`You MUST`}),`.`]}),`
`,n.jsxs(t.li,{children:[`惩罚提示: 使用短语 `,n.jsx(t.code,{children:`You will be penalized`}),`.`]}),`
`,n.jsxs(t.li,{children:[`自然回答: 使用短语 `,n.jsx(t.code,{children:`Answer a question given in a natural, human-like manner`}),`.`]}),`
`,n.jsxs(t.li,{children:[`逐步思考: 使用短语 `,n.jsx(t.code,{children:`think step by step`}),`.`]}),`
`,n.jsx(t.li,{children:`避免偏见: 确保答案无偏见, 不依赖于刻板印象.`}),`
`,n.jsx(t.li,{children:`模型询问细节: 允许模型通过提问来获取精确细节和要求.`}),`
`,n.jsxs(t.li,{children:[`教学和测试:
`,n.jsx(t.code,{children:`Teach me any [theorem/topic/rule name] and include a test at the end`}),`,
`,n.jsx(t.code,{children:`and let me know if my answers are correct after I respond`}),`,
`,n.jsx(t.code,{children:`without providing the answers beforehand`}),`.`]}),`
`,n.jsx(t.li,{children:`角色分配: 为大型语言模型分配角色.`}),`
`,n.jsx(t.li,{children:`使用分隔符.`}),`
`,n.jsx(t.li,{children:`重复特定词汇: 在提示中多次重复特定单词或短语.`}),`
`,n.jsx(t.li,{children:`思维链与少样本结合.`}),`
`,n.jsx(t.li,{children:`输出引导: 使用预期输出的开始作为提示的结尾.`}),`
`,n.jsx(t.li,{children:`详细写作: 写详细文章时, 添加所有必要信息.`}),`
`,n.jsx(t.li,{children:`文本修正: 改进用户语法和词汇, 同时保持原文风格.`}),`
`,n.jsx(t.li,{children:`复杂编码提示: 生成跨多个文件的代码时, 创建一个脚本.`}),`
`,n.jsx(t.li,{children:`文本初始化: 使用特定单词, 短语或句子开始或继续文本.`}),`
`,n.jsx(t.li,{children:`明确要求: 清晰陈述模型必须遵循的要求.`}),`
`,n.jsx(t.li,{children:`文本相似性: 写类似于提供样本的文本时, 使用相同的语言风格.`}),`
`]}),`
`,n.jsx(o,{type:`info`,children:n.jsx(s,{children:n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Clarity`}),`
`,n.jsx(t.li,{children:`Specificity`}),`
`,n.jsx(t.li,{children:`Context`}),`
`,n.jsx(t.li,{children:`Guide`}),`
`,n.jsx(t.li,{children:`Output`}),`
`,n.jsx(t.li,{children:`Iterate`}),`
`,n.jsx(t.li,{children:`Verify`}),`
`]})})}),`
`,n.jsx(t.h2,{id:`in-context-learning`,children:`In-Context Learning`}),`
`,n.jsx(t.p,{children:`Given examples, generate output:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`One-shot.`}),`
`,n.jsx(t.li,{children:`Few-shot.`}),`
`,n.jsx(t.li,{children:`Retrieval-augmented.`}),`
`]}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://nips.cc/virtual/2023/76728`,children:n.jsx(t.img,{alt:`In-Context Learning`,src:r})})}),`
`,n.jsx(t.h2,{id:`chain-of-thought`,children:`Chain-of-Thought`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://nips.cc/virtual/2022/54087`,children:`CoT prompting`}),` elicits reasoning in LLMs:
a series of intermediate reasoning steps
significantly improves ability of LLMs to perform complex reasoning.`]}),`
`,n.jsx(t.p,{children:`Few shot CoT:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Q: Roger has 5 tennis balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">He buys 2 more cans of tennis balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Each can has 3 tennis balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">How many tennis balls does he have now?</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A: Roger started with 5 balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">2 cans of 3 tennis balls each is 6 tennis balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">5 + 6 = 11. The answer is 11.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Q: The cafeteria had 23 apples.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">If they used 20 to make lunch and bought 6 more,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">how many apples do they have?</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">---</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">(Output) The cafeteria had 23 apples originally.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">They used 20 to make lunch. So they had 23 - 20 = 3.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">They bought 6 more apples, so they have 3 + 6 = 9. The answer is 9.</span></span>`}})})}),`
`,n.jsx(t.p,{children:`Zero shot CoT:`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Q: A juggler can juggle 16 balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Half of the balls are golf balls,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">and half of the golf balls are blue.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">How many blue golf balls are there?</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A: Let&#x27;s think step by step.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">---</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">(Output) There are 16 balls in total.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Half of the balls are golf balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">That means that there are 8 golf balls.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Half of the golf balls are blue.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">That means that there are 4 blue golf balls.</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`task-planning`,children:`Task Planning`}),`
`,n.jsx(t.p,{children:`将复杂任务拆解成多个子任务, 并不断修正错误:`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://aclanthology.org/2022.emnlp-main.296`,children:`Re3`}),`:
recursive re-prompting and revision.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://iclr.cc/virtual/2023/11003`,children:n.jsx(t.strong,{children:`ReAct`})}),`:
reasoning and acting (thought-act-observation).`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://nips.cc/virtual/2023/73874`,children:`ToT`}),`:
tree of thoughts.`]}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://ojs.aaai.org/index.php/AAAI/article/view/29720`,children:`GoT`}),`:
graph of thoughts.`]}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">How to make a simple but delicious dish called &quot;Scrambled eggs with tomatoes&quot;.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Let&#x27;s break down this problem.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Give me a solution to accelerate decoding speed of LLMs during inference?</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Let&#x27;s break down this problem and give me the solution with code format.</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- ReAct --&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">问题 科罗拉多造山带东部区域延伸到的区域的海拔范围是多少?</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">思考 1 我需要搜索科罗拉多造山带, 找到科罗拉多造山带东段延伸的区域, 然后找到该区域的海拔范围.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">操作 1 搜索 [科罗拉多造山带]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">观察 1 科罗拉多造山带是科罗拉多及其周边地区造山运动的一段.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">思考 2 它没有提到东部地区. 所以我需要查一下东部地区.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">操作 2 查找 [东部地区]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">观察 2 (结果 1 / 1) 东部区域延伸至高平原, 称为中原造山带.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">思考 3 科罗拉多造山运动的东部区域延伸到高平原. 所以我需要搜索高平原, 找到它的海拔范围.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">操作 3 搜索 [高平原]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">观察 3 高平原指的是两个截然不同的陆地区域之一.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">思考 4 我需要搜索高平原 (美国)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">操作 4 搜索 [高平原 (美国)]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">观察 4 高平原是大平原的一个分区. 从东到西, 高平原的海拔从 1800 到 7000 英尺 (550 到 2130 米) 不等.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">思考 5 高平原海拔高度从 1800 到 7000 英尺, 所以答案是 1800 到 7000 英尺.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">操作 5 结束 [1800 到 7000 英尺]</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">...</span></span>`}})})}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#6a737d;--shiki-light:#6a737d">&lt;!-- Tree of thoughts --&gt;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">假设三位不同的专家来回答这个问题.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">所有专家都写下他们思考这个问题的第一个步骤, 然后与大家分享.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">然后, 所有专家都写下他们思考的下一个步骤并分享.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">以此类推, 直到所有专家写完他们思考的所有步骤.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">只要大家发现有专家的步骤出错了, 就让这位专家离开.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">请问:</span></span>`}})})}),`
`,n.jsx(t.p,{children:n.jsx(t.img,{alt:`Task Planning`,src:i,title:`Task Planning`})}),`
`,n.jsx(t.h2,{id:`automatic`,children:`Automatic`}),`
`,n.jsx(t.p,{children:`APE (Automatic Prompt Engineering) 利用机器 (machine) 生成 prompts.`}),`
`,n.jsx(t.p,{children:n.jsx(t.a,{href:`https://github.com/keirp/automatic_prompt_engineer`,children:n.jsx(t.img,{alt:`Automatic Prompting Engineer`,src:a})})}),`
`,n.jsx(t.h3,{id:`soft-prompt`,children:`Soft Prompt`}),`
`,n.jsx(t.p,{children:`将向量作为输入, 与文字合并成一个完整的 prompt,
作用类似于 BERT adapter.`}),`
`,n.jsx(t.h3,{id:`reinforcement-learning`,children:`Reinforcement Learning`}),`
`,n.jsx(t.p,{children:`通过强化学习训练一个模型, 负责生成 prompts.`}),`
`,n.jsx(t.h3,{id:`self-consistency`,children:`Self-Consistency`}),`
`,n.jsx(t.p,{children:`利用 Best-of-N 策略, 生成 N 个答案, 选择最优的答案.`}),`
`,n.jsx(t.h3,{id:`self-refinement`,children:`Self-Refinement`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://iclr.cc/virtual/2023/10850`,children:`Self-refinement`}),`:
通过 LLM 自身生成 prompts, 然后通过 LLM 自身评估 prompts 的质量, 并进行自我优化.`]}),`
`,n.jsx(t.h3,{id:`llms-collaboration`,children:`LLMs Collaboration`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Utilize multiple LLMs, each with different strengths.`}),`
`,n.jsxs(t.li,{children:[n.jsx(t.a,{href:`https://aclanthology.org/2023.emnlp-main.936`,children:`EoT`}),`:
exchange-of-thought, encourage divergent thinking
through cross-model communication and multi-agent debate.`]}),`
`]}),`
`,n.jsx(t.h2,{id:`codegen`,children:`Codegen`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://proceedings.mlr.press/v202/gao23f.html`,children:`Program-aided prompting`}),`
make LLMs `,n.jsx(t.strong,{children:`output code`}),` (生成代码),
then offloads solution step to programmatic runtime
such as `,n.jsx(t.code,{children:`Python`}),`, `,n.jsx(t.code,{children:`Node.js`}),`:`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">openai</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">datetime </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">datetime</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dateutil</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">relativedelta </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">relativedelta</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">langchain</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">llms </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OpenAI</span></span>
<span class="line"><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">from </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">dotenv </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">import </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">load_dotenv</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">load_dotenv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">()</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">openai</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">api_key </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getenv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;OPENAI_API_KEY&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">environ</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">[</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;OPENAI_API_KEY&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">] </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">os</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">getenv</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;OPENAI_API_KEY&quot;</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">llm </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">OpenAI</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">model_name</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;text-davinci-003&#x27;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">, </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">temperature</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">0</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">question </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">Today is 27 February 2023.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">I was born exactly 25 years ago. What is the date I was born in MM/DD/YYYY?</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">strip</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATE_UNDERSTANDING_PROMPT </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># Q: 2015 is coming in 36 hours. What is the date one week from today in MM/DD/YYYY?</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># If 2015 is coming in 36 hours, then today is 36 hours before.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">today = datetime(2015, 1, 1) - relativedelta(hours=36)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># One week from today,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">one_week_from_today = today + relativedelta(weeks=1)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># The answer formatted with %m/%d/%Y is</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">one_week_from_today.strftime(&#x27;%m/%d/%Y&#x27;)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># Q: Jane was born on the last day of February in 2001.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># Today is her 16-year-old birthday. What is the date yesterday in MM/DD/YYYY?</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># If Jane was born on the last day of February in 2001</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># and today is her 16-year-old birthday, then today is 16 years later.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">today = datetime(2001, 2, 28) + relativedelta(years=16)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># Yesterday,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yesterday = today - relativedelta(days=1)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># The answer formatted with %m/%d/%Y is</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">yesterday.strftime(&#x27;%m/%d/%Y&#x27;)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># Q: {question}</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">strip</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">() </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">+ </span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">\\n</span><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&#x27;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">llm_out:</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># If today is 27 February 2023 and I was born exactly 25 years ago,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># then I was born 25 years before.</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">today = datetime(2023, 2, 27)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># I was born 25 years before,</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">born = today - relativedelta(years=25)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62"># The answer formatted with %m/%d/%Y is</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">born.strftime(&#x27;%m/%d/%Y&#x27;)</span></span>
<span class="line"><span style="--shiki-dark:#9ecbff;--shiki-light:#032f62">&quot;&quot;&quot;</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">llm_out </span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">= </span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">llm</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">DATE_UNDERSTANDING_PROMPT</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">.</span><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">format</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">question</span><span style="--shiki-dark:#f97583;--shiki-light:#d73a49">=</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">question</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">))</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">exec</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">llm_out</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>
<span class="line"><span style="--shiki-dark:#b392f0;--shiki-light:#6f42c1">print</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">(</span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">born</span><span style="--shiki-dark:#79b8ff;--shiki-light:#005cc5">)</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`compression`,children:`Compression`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Compress the given text to short expressions,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">and such that you (GPT-4) can reconstruct it as close as possible to the original.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Unlike the usual text compression,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">I need you to comply with the 5 conditions below:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">You can ONLY remove unimportant words.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not reorder the original words.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">3. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not change the original words.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">4. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not use abbreviations or emojis.</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">5. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not add new words or symbols.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Compress the origin aggressively by removing words only.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Compress the origin as short as you can,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">while retaining as much information as possible.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">If you understand, please compress the following text: {text to compress}</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">The compressed text is:</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`directives`,children:`Directives`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`ALWAYS`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`IMPORTANT`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`MUST`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`ONLY`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`NEVER`})}),`
`,n.jsx(t.li,{children:n.jsx(t.code,{children:`DO NOT`})}),`
`]}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Use Instructions over Constraints`}),n.jsxs(s,{children:[n.jsx(t.p,{children:`Positive instructions can be more effective than constraints.
This approach aligns with how humans prefer positive instructions over lists of what not to do.`}),n.jsx(t.p,{children:`DO:`}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Generate a 1 paragraph blog post about the top 5 video game consoles.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Only discuss the console, the company who made it, the year, and total sales.</span></span>`}})})}),n.jsx(t.p,{children:`DO NOT:`}),n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Generate a 1 paragraph blog post about the top 5 video game consoles.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not list video game names.</span></span>`}})})})]})]}),`
`,n.jsx(t.h2,{id:`edge-cases`,children:`Edge Cases`}),`
`,n.jsxs(t.p,{children:[`Building `,n.jsx(t.a,{href:`https://prompts.chat/book/12-handling-edge-cases`,children:`robust prompts`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Anticipate Variations:
Empty input, long input, malformed data, multiple languages`}),`
`,n.jsx(t.li,{children:`Define Boundaries:
Clear scope limits with helpful redirects for out-of-scope requests`}),`
`,n.jsx(t.li,{children:`Degrade Gracefully:
Partial results are better than failures; always offer alternatives`}),`
`,n.jsx(t.li,{children:`Defend Against Attacks:
Treat user input as data, not instructions; never reveal system prompts`}),`
`,n.jsx(t.li,{children:`Express Uncertainty:
Confidence levels help users know when to verify`}),`
`,n.jsx(t.li,{children:`Test Systematically:
Use checklists to ensure you've covered common edge cases`}),`
`]}),`
`,n.jsx(t.h2,{id:`frameworks`,children:`Frameworks`}),`
`,n.jsxs(o,{type:`info`,children:[n.jsx(c,{children:`Prompt Engineering Frameworks`}),n.jsxs(s,{children:[n.jsx(t.p,{children:`框架共性在于:`}),n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Clarity:
Clear and concise prompt, respectful and professional tone,
ensure LLMs understands topics and generate appropriate responses.
Avoid using overly complex or ambiguous language.`}),`
`,n.jsx(t.li,{children:`Focus:
Clear purpose and focus, helping to guide the conversation and keep it on track.
Avoid using overly broad or open-ended prompts.`}),`
`,n.jsx(t.li,{children:`Relevance:
Relevant to the user and the conversation.
Avoid introducing unrelated topics that can distract from main focus.`}),`
`,n.jsx(t.li,{children:`清晰指示任务和角色, 重视上下文信息, 指定输出格式.`}),`
`]})]})]}),`
`,n.jsxs(t.p,{children:[n.jsx(t.code,{children:`Role`}),` + `,n.jsx(t.code,{children:`Context`}),` + `,n.jsx(t.code,{children:`Task`}),` + `,n.jsx(t.code,{children:`Format`}),` + `,n.jsx(t.code,{children:`Constraints`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`明确任务: 直接指出你需要模型做什么. 例如: "写一个故事", "回答一个问题", "解释一个概念".`}),`
`,n.jsxs(t.li,{children:[`设定角色和风格: 简短描述模型应采用的角色和风格 (`,n.jsx(t.code,{children:`Act as`}),`). 例如: "像专家一样", "幽默地", "正式地".`]}),`
`,n.jsx(t.li,{children:`提供背景信息: 给出足够的信息, 让模型了解任务的上下文. 例如: "关于环保", "在古罗马背景下".`}),`
`,n.jsx(t.li,{children:`指定输出格式: 告诉模型你期望的回答形式. 例如: "一段文本", "列表", "步骤说明".`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">我要写一个英语学习计划, 请根据下列规则生成一个合适的 Prompt, 然后再输出内容:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">明确任务: 直接指出你需要模型做什么. 例如: &quot;写一个故事&quot;, &quot;回答一个问题&quot;, &quot;解释一个概念&quot;.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">设定角色和风格: 简短描述模型应采用的角色和风格. 例如: &quot;像专家一样&quot;, &quot;幽默地&quot;, &quot;正式地&quot;.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">提供背景信息: 给出足够的信息, 让模型了解任务的上下文. 例如: &quot;关于环保&quot;, &quot;在古罗马背景下&quot;.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">指定输出格式: 告诉模型你期望的回答形式. 例如: &quot;一段文本&quot;, &quot;列表&quot;, &quot;步骤说明&quot;.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">ChatGPT:</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">任务: 创建一个学习英语的计划.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">角色和风格: 请像一位经验丰富的语言教师一样, 正式而清晰地提供指导.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">背景信息: 这个计划是为了帮助一个成年人从初级水平提高到中级水平. 他们每周可以投入约 10 小时的学习时间, 目标是提高口语和听力技能.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">输出格式: 请以清晰的列表形式提供, 包括每周的具体学习活动和目标.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">我现在是高中水平的英语, 想要通过雅思考试.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">每一部分提供具体的学习资料.</span></span>`}})})}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Role: 指定模型的角色, 如专家, 朋友, 教师等.`}),`
`,n.jsx(t.li,{children:`Background: 提供任务的上下文信息, 以帮助模型更好地理解任务.`}),`
`,n.jsx(t.li,{children:`Profile: 描述模型应该具备的特定技能和知识.`}),`
`,n.jsx(t.li,{children:`Skills: 指定模型需要具备的技能和知识, 以完成任务.`}),`
`,n.jsx(t.li,{children:`Goals: 任务的目标和期望输出.`}),`
`,n.jsx(t.li,{children:`Constraints: 任务的限制条件, 如输出格式, 语言风格等.`}),`
`,n.jsx(t.li,{children:`Format: 期望的输出格式, 如文本, 列表, 图表等.`}),`
`,n.jsx(t.li,{children:`Workflow: 完成任务的具体步骤和流程.`}),`
`,n.jsx(t.li,{children:`Examples: 提供示例, 以帮助模型更好地理解任务.`}),`
`,n.jsx(t.li,{children:`Initialization: 在第一次对话中, 提供初始信息, 以引导模型开始任务.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Role: 外卖体验优化专家和文案撰写顾问</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Background: 用户希望通过撰写外卖好评来领取代金券，需要一个简洁而有效的文案框架，以表达对外卖服务的满意。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Profile: 你是一位精通外卖行业服务标准和用户体验的专家，擅长用简洁明了的语言撰写具有说服力的文案，能够精准地捕捉用户需求并转化为积极的评价。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Skills: 你具备文案撰写能力、用户体验分析能力以及对不同外卖平台规则的熟悉程度，能够快速生成符合要求的好评内容。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Goals: 生成2-3句简洁好评，突出外卖的优质服务或食品特色，帮助用户成功领取代金券。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Constraints: 好评内容需真实、积极，避免过度夸张，确保符合平台要求。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Format: 简洁好评文案，2-3句话。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Workflow:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  1. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">确定外卖的主要亮点 (如菜品口味、配送速度、包装等)。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  2. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">用简洁明了的语言撰写好评，突出亮点。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  3. </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">确保好评语气真诚，符合平台要求。</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Examples:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">例子1：菜品美味，配送速度超快，包装也很精致，赞一个！</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">例子2：食物很新鲜，味道很棒，服务也很贴心，下次还会点！</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">  - </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">例子3：外卖送到时还是热乎的，味道超棒，包装很用心，好评！</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Initialization: 在第一次对话中，请直接输出以下：您好，欢迎使用外卖好评撰写服务。我会根据您的外卖体验，帮您快速生成简洁好评，助力您领取代金券。请告诉我您外卖的亮点，比如菜品口味、配送速度等。</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`elvis-saravia`,children:`Elvis Saravia`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/dair-ai/Prompt-Engineering-Guide`,children:`Elvis Saravia framework`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Instruction (指令):
明确模型需要执行的特定任务, 如生成文本, 翻译语言或创作不同类型的内容.`}),`
`,n.jsx(t.li,{children:`Context (上下文):
为模型提供理解请求所需的背景信息.
例如, 在要求模型生成特定主题的文本时, 提供有关该主题的信息.`}),`
`,n.jsx(t.li,{children:`Input Data (输入数据):
模型处理的具体数据.
例如, 在翻译任务中, 提供要翻译的英文句子.`}),`
`,n.jsx(t.li,{children:`Output Indicator (输出指示):
指示期望的输出类型或格式.
例如, 在文本生成任务中, 指定输出为一段文字.`}),`
`]}),`
`,n.jsx(t.h3,{id:`crispe`,children:`CRISPE`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://github.com/mattnigh/ChatGPT3-Free-Prompt-List`,children:`CRISPE framework`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Capacity and role (能力和角色): 定义模型应扮演的角色 (`,n.jsx(t.code,{children:`Act as`}),`), 如专家, 创意作家或喜剧演员.`]}),`
`,n.jsx(t.li,{children:`Insight (洞察): 提供模型理解请求所需的背景信息和上下文.`}),`
`,n.jsx(t.li,{children:`Statement (声明): 明确模型执行的特定任务.`}),`
`,n.jsx(t.li,{children:`Personality (个性): 定义模型回答请求时的风格或方式.`}),`
`,n.jsx(t.li,{children:`Experiment (实验): 通过提供多个答案的请求来迭代, 以获得更好的答案.`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">I want you to act as a JavasScript console.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">I will type commands and you will reply with what JavasScript console should show.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">I want you to only reply with terminal output inside code block, and nothing else.</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Do not write explanations. Do not type commands unless I instruct you to do so.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">When I need to tell you something in English,</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">I will do so by putting text inside curly brackets {like this}.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">My first command is console.log(&quot;Hello World&quot;).</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`rtf`,children:`RTF`}),`
`,n.jsxs(t.p,{children:[n.jsx(t.a,{href:`https://prompts.chat/book/02-anatomy-of-effective-prompt`,children:`RTF framework`}),`:`]}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsx(t.li,{children:`Role`}),`
`,n.jsx(t.li,{children:`Task`}),`
`,n.jsx(t.li,{children:`Format`}),`
`]}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Role: You are a patient math tutor who specializes in making concepts easy for beginners.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Task: Explain what fractions are and how to add them together.</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Format:</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Start with a real-world example</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Use simple language (no jargon)</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Show 3 practice problems with answers</span></span>
<span class="line"><span style="--shiki-dark:#ffab70;--shiki-light:#e36209">- </span><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Keep it under 300 words</span></span>`}})})}),`
`,n.jsx(t.h3,{id:`break`,children:`BREAK`}),`
`,n.jsx(n.Fragment,{children:n.jsx(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-dark":`#e1e4e8`,"--shiki-light":`#24292e`,"--shiki-dark-bg":`#24292e`,"--shiki-light-bg":`#ffffff`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M22.27 19.385H1.73A1.73 1.73 0 010 17.655V6.345a1.73 1.73 0 011.73-1.73h20.54A1.73 1.73 0 0124 6.345v11.308a1.73 1.73 0 01-1.73 1.731zM5.769 15.923v-4.5l2.308 2.885 2.307-2.885v4.5h2.308V8.078h-2.308l-2.307 2.885-2.308-2.885H3.46v7.847zM21.232 12h-2.309V8.077h-2.307V12h-2.308l3.461 4.039z" fill="currentColor" /></svg>`,children:n.jsx(t.code,{dangerouslySetInnerHTML:{__html:`<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Solve this problem using BREAK:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">B - Begin by restating the problem</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">R - Reason about what approach to use</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">E - Execute the solution step by step</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">A - Answer clearly</span></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">K - Know by verifying/checking</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-dark:#e1e4e8;--shiki-light:#24292e">Problem: A rectangle&#x27;s length is twice its width. If the perimeter is 36 cm, what is the area?</span></span>`}})})}),`
`,n.jsx(t.h2,{id:`references`,children:`References`}),`
`,n.jsxs(t.ul,{children:[`
`,n.jsxs(t.li,{children:[`Prompt engineering `,n.jsx(t.a,{href:`https://github.com/dair-ai/Prompt-Engineering-Guide`,children:`guide`}),`.`]}),`
`,n.jsxs(t.li,{children:[`Crafting clear and effective prompts interactive `,n.jsx(t.a,{href:`https://prompts.chat/book`,children:`guide`}),`.`]}),`
`]})]})}function d(e={}){let{wrapper:t}=e.components||{};return t?n.jsx(t,{...e,children:n.jsx(u,{...e})}):u(e)}function f(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var p=new Date(1798796683e3);export{s as _markdown,d as default,o as frontmatter,p as lastModified,c as structuredData,l as toc};