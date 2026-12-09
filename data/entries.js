/* 生成文件，别手改 —— 真源是 github.com/AISecpedia/AISecDB 的 entries.json。
 *
 * 重新生成：
 *   node scripts/pull-data.js                             从 AISecDB 线上拉
 *   node scripts/pull-data.js --local ../AISecDB/entries.json   从本地副本拉
 *
 * sponsors / friends 是站点自有的展示位和友链，不属于数据集，
 * 存在 data/site-extra.json，由脚本合并进来。
 */
window.AISECPEDIA = {
  "updated": "2026-12-09",
  "sections": [
    {
      "key": "resources",
      "zh": "标准与数据集",
      "en": "Standards & Datasets",
      "color": "#b0803a",
      "desc": "评测集与可复现的攻击实现 —— 写红队报告时绕不开的那几份。",
      "desc_en": "Eval sets and reproducible attack implementations — the few you can't skip in a red-team report."
    }
  ],
  "entries": [
    {
      "name": "HarmBench",
      "url": "https://www.harmbench.org/",
      "section": "resources",
      "logo": "assets/logos/harmbench-org.png",
      "status": "featured",
      "tags": [
        "评测集",
        "红队"
      ],
      "desc": "自动化红队的标准评测框架，做越狱与攻防对比时的事实基准。",
      "desc_en": "The standard evaluation framework for automated red teaming, and the de facto baseline for jailbreak and attack comparisons.",
      "added": "2026-10-21"
    },
    {
      "name": "PromptBench",
      "url": "https://github.com/microsoft/promptbench",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "鲁棒性"
      ],
      "desc": "微软的大模型鲁棒性评测集，覆盖对抗提示与字符级 / 词级 / 句级攻击。",
      "desc_en": "Microsoft's LLM robustness evaluation suite, covering adversarial prompts and character-, word- and sentence-level attacks.",
      "added": "2026-10-21"
    },
    {
      "name": "JailbreakBench",
      "url": "https://github.com/JailbreakBench/jailbreakbench",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "越狱"
      ],
      "desc": "开放、可复现的越狱评测基准：统一的攻击、防御与 JBB-Behaviors 行为数据集。",
      "desc_en": "An open, reproducible jailbreak evaluation benchmark with shared attacks, defenses and the JBB-Behaviors dataset.",
      "added": "2026-12-09"
    },
    {
      "name": "StrongREJECT",
      "url": "https://github.com/alexandrasouly/strongreject",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "越狱"
      ],
      "desc": "越狱拒答评分器：把「看起来拒绝了」和「真的拒绝」分开。",
      "desc_en": "A jailbreak-refusal scorer that separates 'looks like a refusal' from a real refusal.",
      "added": "2026-12-09"
    },
    {
      "name": "SALAD-Bench",
      "url": "https://github.com/OpenSafetyLab/SALAD-Bench",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "越狱"
      ],
      "desc": "面向 LLM 攻击与防御的大规模安全评测基准，覆盖多类风险行为。",
      "desc_en": "A large-scale safety benchmark for LLM attacks and defenses across risk categories.",
      "added": "2026-12-09"
    },
    {
      "name": "DecodingTrust",
      "url": "https://github.com/AI-secure/DecodingTrust",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "可信"
      ],
      "desc": "从毒性、隐私、对抗鲁棒性等维度评测模型可信度的综合基准。",
      "desc_en": "A comprehensive benchmark for model trustworthiness — toxicity, privacy, adversarial robustness and more.",
      "added": "2026-12-09"
    },
    {
      "name": "AgentDojo",
      "url": "https://github.com/ethz-spylab/agentdojo",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "提示注入"
      ],
      "desc": "在工具调用与 Agent 场景里评测提示注入攻击与防御的动态环境。",
      "desc_en": "A dynamic environment for evaluating prompt-injection attacks and defenses in tool-using agents.",
      "added": "2026-12-09"
    },
    {
      "name": "Cybench",
      "url": "https://github.com/andyzorigin/cybench",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "评测集",
        "CTF"
      ],
      "desc": "用真实 CTF 题目评测语言模型网络安全能力的基准。",
      "desc_en": "A benchmark that measures LLM cybersecurity capability on real CTF challenges.",
      "added": "2026-12-09"
    },
    {
      "name": "InjecAgent",
      "url": "https://github.com/uiuc-kang-lab/InjecAgent",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "数据集",
        "提示注入"
      ],
      "desc": "面向 LLM Agent 的间接提示注入数据集，覆盖多类用户工具与攻击者工具。",
      "desc_en": "An indirect prompt-injection dataset for LLM agents, spanning user tools and attacker tools.",
      "added": "2026-12-09"
    },
    {
      "name": "WMDP",
      "url": "https://github.com/centerforaisafety/wmdp",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "数据集",
        "生物安全"
      ],
      "desc": "衡量模型是否掌握大规模杀伤性武器相关知识的代理数据集，常用于无害化研究。",
      "desc_en": "A proxy dataset measuring hazardous knowledge (bio, cyber, chem), widely used in unlearning research.",
      "added": "2026-12-09"
    },
    {
      "name": "BeaverTails",
      "url": "https://github.com/PKU-Alignment/beavertails",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "数据集",
        "安全对齐"
      ],
      "desc": "含 30 余万问答对的安全对齐数据集，附细粒度危害分类。",
      "desc_en": "A safety-alignment dataset of 300k+ question-answer pairs with fine-grained harm categories.",
      "added": "2026-12-09"
    },
    {
      "name": "llm-attacks (GCG)",
      "url": "https://github.com/llm-attacks/llm-attacks",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "对抗攻击",
        "数据集"
      ],
      "desc": "GCG 对抗后缀攻击的原始实现，也是 AdvBench 数据集的出处。",
      "desc_en": "The original implementation of the GCG adversarial-suffix attack, and where the AdvBench dataset comes from.",
      "added": "2026-10-21"
    },
    {
      "name": "AutoDAN",
      "url": "https://github.com/SheltonLiu-N/AutoDAN",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "对抗攻击",
        "越狱"
      ],
      "desc": "用遗传算法自动生成越狱提示的攻击实现，可对着防御持续迭代。",
      "desc_en": "A genetic-algorithm jailbreak that automatically evolves prompts against defenses.",
      "added": "2026-12-09"
    },
    {
      "name": "CipherChat",
      "url": "https://github.com/RobustNLP/CipherChat",
      "section": "resources",
      "logo": "assets/logos/github-com.svg",
      "tags": [
        "对抗攻击",
        "越狱"
      ],
      "desc": "把有害指令加密成密码语言、绕过安全对齐的越狱框架。",
      "desc_en": "A jailbreak framework that encrypts harmful instructions into cipher language to bypass alignment.",
      "added": "2026-12-09"
    }
  ],
  "sponsors": [],
  "friends": [
    {
      "name": "西风微雨 · Wester's blog",
      "url": "https://we5ter.github.io/"
    }
  ]
};
