# AI Companies and Products

The labs that build foundation models and the flagship products they ship. Entries are intentionally brief – for technical depth on the models, see the Core Concepts and Architecture Variants sections of [`glossary.md`](./glossary.md); for the platforms these companies operate, see the Frameworks, Platforms, and Runtimes section of [`glossary.md`](./glossary.md). NVIDIA (hardware, already covered in GPU, NIM, Triton, TensorRT-LLM, and NVLink entries) and Microsoft (covered through Azure OpenAI, Microsoft 365 Copilot, GitHub Copilot, and Microsoft Agent Framework entries) are intentionally not listed again here.

## Frontier Labs

**[OpenAI](https://openai.com/about/).** The most-recognized name in commercial AI, creator of the GPT family, the o-series of reasoning models, ChatGPT, Sora, and the relaunched Codex agentic coding product. Founded in 2015 as a nonprofit and now a capped-profit company under a nonprofit parent, with deep Microsoft investment and infrastructure partnership. See the ChatGPT vs. GPT vs. OpenAI mix-up earlier in the doc for the product-vs-model framing <!-- index: OpenAI -->

**[Anthropic](https://www.anthropic.com/company).** AI safety lab founded 2021. Builds the Claude model family (Opus, Sonnet, Haiku) and originated Constitutional AI and the Model Context Protocol (see Constitutional AI and MCP entries). Backed by Amazon and Google with infrastructure across both clouds <!-- index: Anthropic -->

**[Google DeepMind](https://deepmind.google/).** Google's combined AI research division, formed in April 2023 by merging the original DeepMind (acquired 2014, of AlphaGo and AlphaFold fame) with Google Brain. Builds the Gemini family of multimodal models and the Veo and Imagen generative-media models. See the Gemini mix-up at the end of this section for the model-vs-product-vs-lab-vs-parent confusion <!-- index: Google DeepMind -->

**[Meta AI / FAIR](https://ai.meta.com/).** Meta's AI organization, comprising Fundamental AI Research (FAIR) and product AI teams. Builds the Llama family of open-weight models, has historical lineage to PyTorch, and powers the Meta AI assistant embedded across WhatsApp, Instagram, Messenger, and Facebook. The largest commercial source of frontier-scale open-weight model releases <!-- index: Meta AI / FAIR -->

**[xAI](https://x.ai/about).** AI company founded 2023; acquired X (formerly Twitter) in an all-stock deal in March 2025, making the two a single corporate entity. Builds the Grok model family and operates the Colossus GPU supercluster in Memphis, Tennessee. The Grok product is integrated into X and offered standalone at grok.com <!-- index: xAI -->

**[Mistral AI](https://mistral.ai/about).** French AI lab founded 2023. Releases open-weight models (Mistral 7B, the Mixtral 8x7B and 8x22B MoE models) alongside proprietary frontier models (Mistral Large, Medium). Positioned around European AI sovereignty and one of Europe's highest-valued AI companies <!-- index: Mistral AI -->

**[DeepSeek](https://arxiv.org/abs/2501.12948).** Chinese AI lab spun out of the High-Flyer quantitative hedge fund. Drew global attention with the January 2025 release of DeepSeek-R1, a reasoning model that matched OpenAI's o1 on benchmarks at a fraction of the reported training cost (see Reasoning Model and Test-Time Compute entries for context) <!-- index: DeepSeek -->

**[Alibaba (Qwen)](https://qwen.ai/).** Alibaba Cloud's Qwen team releases the Qwen family of open-weight LLMs and vision-language models, consistently competitive with US open-weight releases on open-model leaderboards. One of the most prominent Chinese frontier AI efforts <!-- index: Alibaba (Qwen) -->

**[Cohere](https://cohere.com/about).** Enterprise-focused AI company founded 2019. Builds the Command R / R+ models tuned for retrieval-augmented generation and tool use, plus Embed and Rerank models for the retrieval stack. Announced a merger with Germany's Aleph Alpha on April 24, 2026 (combined valuation ~$20B, Cohere shareholders ~90%); transaction pending regulatory approval as of mid-2026 <!-- index: Cohere -->
## Consumer AI Products

Mass-market chat, search, assistant, and generative-media products. Each entry notes which model(s) power the product. Brand and tier names change frequently; URLs are stable.

**[ChatGPT](https://chatgpt.com/).** OpenAI's flagship consumer product, launched November 2022. Web, desktop, and mobile clients with Free, Plus, Pro, Business, Enterprise, and Edu tiers. Powered by the GPT and o-series model families. The product that brought generative AI to mainstream awareness <!-- index: ChatGPT -->

**[Claude](https://claude.ai/).** Anthropic's consumer and team product at claude.ai plus desktop and mobile apps. Free, Pro, Max, Team, and Enterprise tiers. Includes Projects, Artifacts (live-rendered side-panel outputs), and Computer Use. Powered by the Claude model family of the same name <!-- index: Claude -->

**[Gemini](https://gemini.google.com/).** Google's consumer chat product at gemini.google.com and the Gemini mobile app, renamed from Bard in February 2024 to align with the underlying model family. Powered by Gemini Pro and Flash models and integrated across Google Workspace <!-- index: Gemini -->

**[Perplexity](https://www.perplexity.ai/).** Answer engine that combines LLM generation with real-time web search and inline citations. Free and Pro tiers; the Pro tier exposes a choice of underlying model across GPT, Claude, Gemini, and others. Positioned as a search-replacement for research workflows <!-- index: Perplexity -->

**[Microsoft Copilot (consumer)](https://copilot.microsoft.com/).** The free Microsoft chat assistant at copilot.microsoft.com plus Windows, mobile, and Edge integrations. Powered primarily by OpenAI GPT models combined with Bing web search. Distinct from Microsoft 365 Copilot (a paid enterprise SKU; see Enterprise / Developer AI Products) <!-- index: Microsoft Copilot (consumer) -->

**[Meta AI](https://www.meta.ai/).** Meta's consumer assistant, embedded in WhatsApp, Instagram, Messenger, and Facebook, with a standalone destination at meta.ai. Powered by the Llama model family. Has one of the largest installed user surfaces of any consumer AI product through its embedding in Meta's social properties <!-- index: Meta AI -->

**[Grok](https://grok.com/).** xAI's consumer chat product, accessible within X (formerly Twitter) for paid X subscribers and standalone at grok.com. Known for real-time integration with X content and a more permissive content stance than competitors. Not to be confused with Groq, the inference hardware company (see Groq entry) <!-- index: Grok -->

**[Character.AI](https://character.ai/).** Consumer AI-companion product centered on user-created chat personas, one of the largest consumer AI apps by session length. In August 2024, Google entered into a ~$2.7B licensing arrangement that took co-founders Noam Shazeer and Daniel De Freitas plus much of the research team back to Google DeepMind, leaving the product as an independent company under a non-exclusive license <!-- index: Character.AI -->

**[NotebookLM](https://notebooklm.google/).** Google's source-grounded research and notes product. Powered by Gemini. Gained viral attention in 2024 with its Audio Overviews feature, which generates podcast-style two-host audio summaries of uploaded sources <!-- index: NotebookLM -->

**[Midjourney](https://www.midjourney.com/).** Independent research lab and consumer AI image-generation product, founded 2022. Originally accessible only through Discord; now available as a web app. One of the most-recognized consumer brands for AI image generation during 2022-2024 <!-- index: Midjourney -->

**[ElevenLabs](https://elevenlabs.io/).** Category-leading AI voice and audio platform offering text-to-speech, voice cloning, dubbing, sound effects, and voice agents. Used as both a consumer product and an API powering a large share of third-party AI audio applications <!-- index: ElevenLabs -->

**[Suno](https://suno.com/).** Generative AI music product launched 2023, producing full songs with vocals from short text prompts. The most-recognized consumer AI music brand alongside Udio. Subject of a 2024 RIAA copyright lawsuit (Universal, Warner, Sony) over training-data sourcing, which remains in active litigation as of mid-2026 <!-- index: Suno -->

**[Runway](https://runwayml.com/).** AI video generation pioneer, founded 2018. Builds the Gen-3 and Gen-4 model families for text-to-video, image-to-video, and video editing, with adoption in independent filmmaking and creative production. One of the longest-running commercial AI video companies <!-- index: Runway -->

**[Sora](https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation).** OpenAI's video generation product, launched December 9, 2024 as a standalone destination at sora.com and bundled into ChatGPT Pro and Plus tiers (Sora 2 added synchronized audio). OpenAI announced its discontinuation on March 24, 2026, citing usage and cost economics; the consumer app and web experience shut down April 26, 2026, with the Sora API sunsetting September 24, 2026. Retained here as a glossary entry because the name still appears widely in 2024-2026 industry discussion <!-- index: Sora -->

**[Luma AI (Dream Machine)](https://lumalabs.ai/dream-machine).** AI video generation product from Luma Labs, founded 2021 around 3D and NeRF technology and later pivoting to video. Dream Machine launched June 2024 as a free web product and became one of the top consumer AI video brands of 2024-2025 alongside Runway and Sora <!-- index: Luma AI -->

**[HeyGen](https://www.heygen.com/).** AI avatar video platform generating talking-head videos from text scripts with cloned voices and faces. Targets both consumer creators and enterprise teams (corporate training, marketing localization). One of the fastest-growing AI video tools of 2024-2025 by revenue, and the consumer-side counterpart to enterprise avatar leader Synthesia <!-- index: HeyGen -->
## Enterprise / Developer AI Products

Coding tools, productivity copilots, autonomous agents, and vertical-specialty applications with major enterprise mindshare.

**[GitHub Copilot](https://github.com/features/copilot).** Microsoft / GitHub's AI pair-programmer, launched 2021 as the first widely-used commercial coding assistant. Available as IDE extensions for VS Code, JetBrains, Neovim, and others, with model selection across GPT, Claude, and Gemini <!-- index: GitHub Copilot -->

**[Cursor](https://cursor.com/).** AI-first code editor built as a fork of VS Code by Anysphere. Rose rapidly through 2024-2025 to become the most-recognized commercial AI IDE, with agent mode, multi-file editing, and tight integration with frontier models <!-- index: Cursor -->

**[Claude Code](https://code.claude.com/docs/en/overview).** Anthropic's terminal-native coding agent and SDK, with IDE integrations for VS Code and JetBrains. Provides agentic file editing, shell command execution, and multi-step task completion <!-- index: Claude Code -->

**[OpenAI Codex](https://openai.com/codex/).** OpenAI's 2025 relaunch of the Codex brand as an agentic coding product with cloud and CLI surfaces. Distinct from the original 2021 Codex API, which powered the first version of GitHub Copilot and was deprecated in 2023 <!-- index: OpenAI Codex -->

**[Gemini CLI](https://github.com/google-gemini/gemini-cli).** Google's open-source agentic coding CLI, powered by Gemini. Targets developer terminal workflows analogous to Claude Code and OpenAI Codex <!-- index: Gemini CLI -->

**[Microsoft 365 Copilot](https://www.microsoft.com/en-us/microsoft-365/copilot).** Microsoft's per-seat enterprise AI assistant embedded across Word, Excel, PowerPoint, Outlook, and Teams. Grounds responses in the user's Microsoft Graph (mail, files, calendar, chats). The flagship example of an enterprise-grounded productivity copilot <!-- index: Microsoft 365 Copilot -->

**[Notion AI](https://www.notion.com/product/ai).** AI features embedded inside Notion: writing assistance, summarization, Q&A over the user's workspace, and an autonomous agent product. One of the most prominent examples of generative AI integrated into mainstream knowledge-work SaaS <!-- index: Notion AI -->

**[Devin](https://devin.ai/).** Cognition Labs' autonomous software-engineer agent, announced March 2024 with general availability later that year. Drew significant attention as the first widely-marketed agentic coder, with mixed real-world reception in independent evaluations. In July 2025 Cognition acquired the Windsurf agent platform's product, IP, and remaining staff, after Google had separately hired away Windsurf's founders and CEO in a $2.4B reverse-acquihire on the same day <!-- index: Devin -->

**[Replit Agent](https://docs.replit.com/replitai/agent).** Replit's in-browser autonomous coding agent. Ships full applications from natural-language prompts inside the Replit cloud development environment. Heavily associated with the "vibe coding" trend of 2024 <!-- index: Replit Agent -->

**[Glean](https://www.glean.com/).** Enterprise search and work assistant that unifies SaaS data sources (Drive, Slack, Notion, Jira, ServiceNow, and others) behind a single AI-powered search and chat surface. One of the most-recognized enterprise AI platforms, with broad deployment across mid-to-large enterprises <!-- index: Glean -->

**[Harvey](https://www.harvey.ai/).** AI platform purpose-built for legal work (contract analysis, drafting, research). Deployed at major global law firms. Built on frontier models with legal-specific tuning and workflow integrations <!-- index: Harvey -->

**[Clay](https://www.clay.com/).** AI-native GTM and sales-prospecting platform. Combines large-scale data enrichment with AI-written outbound, becoming the category-defining product for AI-driven sales workflows. Reached unicorn valuation in early 2025 <!-- index: Clay -->

**[Sierra](https://sierra.ai/).** AI customer-service platform. Builds conversational agents that resolve customer issues end-to-end with deployments across retail, telecom, and travel. One of the most-recognized enterprise AI customer-service brands <!-- index: Sierra -->

**[v0](https://v0.app/).** Vercel's AI UI and app generator. Produces production-quality React and Next.js components from natural-language prompts, with one-click deploy to Vercel infrastructure <!-- index: v0 -->

**[Bolt.new](https://bolt.new/).** StackBlitz's browser-based AI app builder. Generates and runs full-stack applications entirely in the browser, with one-click deploy to Netlify and other targets <!-- index: Bolt.new -->

**[Lovable](https://lovable.dev/).** Swedish AI app builder, one of the fastest-growing applications in the vibe-coding category. Generates full-stack web applications from natural-language prompts <!-- index: Lovable -->

**[Hugging Face](https://huggingface.co/).** The dominant open-source hub for AI models, datasets, and Spaces (hosted demos). Hosts hundreds of thousands of open-weight models including the Llama, Mistral, Qwen, and DeepSeek families, and ships the most-used training and inference toolchain through its Transformers, Diffusers, and Datasets Python libraries. Functions as the de-facto distribution point for the open-model ecosystem <!-- index: Hugging Face -->

**[LangChain](https://www.langchain.com/).** The most-widely-adopted Python and JavaScript framework for building LLM applications, providing abstractions for prompts, retrieval, agents, and tool use. Sister product LangSmith offers tracing, evaluation, and observability for LLM applications. A defining player in the "AI engineering" tooling category that emerged in 2023 <!-- index: LangChain -->

**[Stability AI](https://stability.ai/).** Maker of Stable Diffusion, the open-weight image-generation model family that catalyzed the consumer AI-image boom of 2022. Subsequent releases include Stable Video Diffusion, Stable Audio, and the Stable Diffusion 3 series. Underwent leadership and funding restructuring in 2024 with a new investor group and CEO Prem Akkaraju, and remains one of the few sources of open-weight image-generation models with broad name recognition <!-- index: Stability AI -->

**[Scale AI](https://scale.com/).** Data-labeling and human-feedback infrastructure provider, the dominant supplier of RLHF training data for frontier-model post-training. In June 2025 Meta took a 49% stake (~$14.3B), and co-founder Alexandr Wang joined Meta to lead a new superintelligence unit, in one of the most-discussed talent-and-capital moves of the year <!-- index: Scale AI -->

**[Synthesia](https://www.synthesia.io/).** Enterprise AI avatar video platform, founded 2017. Generates training, marketing, and internal-communications videos from text scripts using a library of stock avatars and customer-licensed custom avatars. Broad Fortune 500 adoption and the foundational reference for "AI video at work." <!-- index: Synthesia -->

**[Salesforce Agentforce](https://www.salesforce.com/agentforce/).** Salesforce's agent platform for autonomous customer-service, sales, and marketing agents, launched September 2024 as the successor to the Einstein Copilot brand. Defines the agent layer atop Salesforce's CRM, Data Cloud, and Slack surfaces and is the most-deployed enterprise agent platform among non-AI-native vendors <!-- index: Salesforce Agentforce -->

**[Inflection AI](https://inflection.ai/).** Original maker of the Pi consumer assistant. In March 2024 Microsoft licensed Inflection's technology for ~$650M and hired most of the team, including co-founders Mustafa Suleyman (now CEO of Microsoft AI) and Karén Simonyan, in what was effectively a reverse-acquihire. The Inflection brand persists as an enterprise AI services company under new leadership, but the original team and product no longer sit there <!-- index: Inflection AI -->

> **Mix-up: Gemini (model) vs. Gemini (product) vs. Google DeepMind (lab) vs. Google (parent).** "Gemini" is overloaded across four levels of the Google AI stack, which makes contractual and architectural conversations ambiguous. Google is the parent company within Alphabet. Google DeepMind is the AI research division that builds the models. Gemini (the model family) refers to specific weights – Gemini 2.5 Pro, Flash, and so on – accessible via the Gemini Developer API (Google AI Studio) and the Vertex AI API. Gemini (the product) is the consumer chat application at gemini.google.com and the Gemini mobile app. The same brand also covers an embedded copilot inside Workspace and an agentic CLI (Gemini CLI). "We're integrating Gemini" tells you nothing without specifying which of those layers, and procurement teams have signed contracts believing they bought one when they bought another.
