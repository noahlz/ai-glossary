# GenAI and LLM Terminology Reference

A working glossary of foundational and tangential terms that comprise common knowledge for an AI professional. Definitions are paraphrased and cited to primary sources or recognized industry references.

Throughout the document, inline callouts in this format flag the most common mix-ups and misuses heard in enterprise conversations:

> **Mix-up:** Brief statement of what people commonly say or believe, and what they actually mean.

## Core Concepts

### Foundation Model

A foundation model is a machine learning or deep learning model trained on vast datasets so it can be applied across a wide range of use cases, with LLMs being one prominent example (Wikipedia, ["Foundation model"](https://en.wikipedia.org/wiki/Foundation_model)). The term reflects a shift from specialized tools to adaptable, general-purpose models. All LLMs are foundation models, but not all foundation models are LLMs (Google Cloud, ["What are foundation models?"](https://cloud.google.com/discover/what-are-foundation-models)). Foundation models can be unimodal (handling text only, for example) or multimodal, combining text with images, audio, or video (Toloka, ["Foundation model: Training data deep dive"](https://toloka.ai/blog/the-power-of-foundation-models/)). Building them is resource-intensive, with the most advanced costing hundreds of millions of dollars in data acquisition and compute (Wikipedia, ["Foundation model"](https://en.wikipedia.org/wiki/Foundation_model)).

> **Mix-up: Generative AI vs. AI vs. ML vs. Deep Learning.** "Our AI strategy" almost always means "our generative AI strategy," which erases decades of unrelated capability. The accurate hierarchy is nested: AI is the broadest field, machine learning is the subset that learns from data, deep learning is the subset of ML that uses multilayer neural networks, and generative AI is the subset of deep learning whose models produce novel content. Collapsing the hierarchy causes organizations to stop investing in traditional ML for forecasting, fraud detection, and recommendation, where most measurable ROI still lives (NVIDIA, ["What's the difference between AI, ML, and Deep Learning?"](https://blogs.nvidia.com/blog/whats-difference-artificial-intelligence-machine-learning-deep-learning-ai/)).

### Large Language Model (LLM)

A subset of foundation models specifically trained on large-scale text corpora and optimized for token prediction (Label Your Data, ["Foundation Model vs LLM"](https://labelyourdata.com/articles/foundation-model-vs-llm)). Architecturally, most LLMs use a decoder-only transformer setup optimized for generative tasks. Examples include GPT-4, Claude, LLaMA, and Mistral, which are trained on terabytes of text and predict the next token in a sequence.

> **Mix-up: AI vs. AGI vs. LLM vs. ChatGPT vs. GPT.** These five terms sit at five different levels of abstraction but collapse into one word in most boardroom conversations. AI is the field, AGI is a hypothetical human-level general system, an LLM is one specific class of deep-learning model, GPT is OpenAI's proprietary Generative Pre-trained Transformer family, and ChatGPT is the consumer product wrapping a GPT model in a UI, system prompt, memory, and moderation stack. TechTarget's analogy is useful: GPT is the engine, ChatGPT is the car, OpenAI is the manufacturer, AGI is a destination none of them has reached (TechTarget, ["ChatGPT vs. GPT"](https://www.techtarget.com/searchenterpriseai/feature/ChatGPT-vs-GPT-How-are-they-different)).

> **Mix-up: "GPT" as a generic term.** "GPT" has drifted into shorthand for any LLM, the way "Kleenex" became generic for tissue. Strictly, GPT refers only to OpenAI's model family. Claude, Gemini, Llama, Mistral, and DeepSeek are not GPTs. The slippage creates contractual ambiguity, since "no GPT in our pipeline" might mean "no OpenAI" to one party and "no large language model at all" to a lawyer reading the same clause.

### Transformer

A neural network architecture introduced by Vaswani et al. in the 2017 paper "Attention Is All You Need," which replaces recurrence and convolution with attention mechanisms (CalmOps, ["Transformer Architecture"](https://calmops.com/algorithms/transformer-attention-mechanisms/)). The transformer relies solely on self-attention to compute representations of its input and output without using sequence-aligned RNNs or convolution (MachineLearningMastery, ["The Transformer Attention Mechanism"](https://machinelearningmastery.com/the-transformer-attention-mechanism/)). This change enabled parallelization and scalability across long sequences, and as of 2026, transformers underpin nearly all current AI systems including GPT-4, Claude, and vision transformers (CalmOps, ["Transformer Architecture"](https://calmops.com/algorithms/transformer-attention-mechanisms/)).

### Attention Mechanism

A component of transformer models that computes a weighted combination of all inputs at each position, allowing the model to assign higher weights to more relevant tokens and lower weights to less relevant ones rather than treating all positions identically (Colabcodes, ["The Attention Mechanism and Transformer Architecture Explained"](https://www.colabcodes.com/post/attention-mechanism-and-transformer-architecture)). Instead of processing tokens step by step, attention lets a token "look" at every other token directly and in parallel, weighting which words matter most in the current context (Skywork.ai, ["Transformer Architecture: Attention Mechanism Fully Explained"](https://skywork.ai/blog/llm/transformer-architecture-attention-mechanism-fully-explained/)).

### Self-Attention

A specific form of attention where the representation of a sequence is computed by relating different words in the same sequence to one another (MachineLearningMastery, ["The Transformer Attention Mechanism"](https://machinelearningmastery.com/the-transformer-attention-mechanism/)). Self-attention computes vectors of weights, where each weight represents how important one token is to another in determining the meaning of the input (Medium, Tahir, ["Understanding LLM Context Windows"](https://medium.com/@tahirbalarabe2/understanding-llm-context-windows-tokens-attention-and-challenges-c98e140f174d)).

### Token

The unit of text that an LLM processes, which can be a whole word, a subword, a character, or a punctuation mark depending on how the tokenizer breaks down the text (MLQ.ai, ["Understanding Tokens & Context Windows"](https://blog.mlq.ai/tokens-context-window-llms/)). The set of unique tokens an LLM is trained on is known as its vocabulary (Microsoft Learn, ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens)). As a rough approximation, one token represents about four characters or three-quarters of a word, though this varies by language and tokenizer (Redis, ["LLM context windows"](https://redis.io/blog/llm-context-windows/)).

> **Mix-up: Tokens vs. words.** Vendors price and rate-limit in tokens, and users routinely assume a token is a word. Modern LLMs use subword tokenization, so a token can be a whole common word, a fragment of an uncommon word, a single character, a punctuation mark, or whitespace. The rule of thumb of 0.75 words per token holds for English but breaks down badly for code, rare names, and non-English text, where the same content can cost two to three times as much in tokens as the English equivalent (Microsoft Learn, ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens)).

### Tokenization

The process of breaking text into tokens, enabling models to convert human-readable text into numerical representations that neural networks can process (QubitTool, ["Context Window and Token Complete Guide"](https://qubittool.com/blog/context-window-token-complete-guide)). Modern LLMs typically use subword tokenization methods like Byte Pair Encoding (BPE), WordPiece, or SentencePiece to handle diverse vocabulary efficiently (GeeksforGeeks, ["Tokens and Context Windows in LLMs"](https://www.geeksforgeeks.org/artificial-intelligence/tokens-and-context-windows-in-llms/)).

### Context Window

The maximum amount of text in tokens that a model can consider at one time when generating output, often described as the model's "working memory" (Wikipedia, ["Context window"](https://en.wikipedia.org/wiki/Context_window)). Everything sent in a prompt, retrieved documents, conversation history, and the response itself must fit within this limit (Redis, ["LLM context windows"](https://redis.io/blog/llm-context-windows/)). Increasing context window size generally translates to increased accuracy, fewer hallucinations, and more coherent responses, though models exhibit a U-shaped position bias known as the "lost-in-the-middle" effect, where information placed in the middle of a long context is recalled less reliably than information placed at the beginning or end (Liu et al., ["Lost in the Middle: How Language Models Use Long Contexts,"](https://arxiv.org/abs/2307.03172) 2023).

> **Mix-up: Parameters vs. tokens vs. context window.** All three are big numbers attached to LLMs, and they get reported interchangeably in press releases. Parameters are the learned weights fixed after training. Tokens are discrete units of text flowing through the model at inference. The context window is the maximum number of tokens (input plus output) the model can consider in a single request. A 7-billion-parameter model can have a 1-million-token context window, and a 400-billion-parameter model can have a 32K context window. The numbers are not comparable, and confusing them produces nonsense procurement criteria like "we need a bigger model" when the actual constraint is context length.

### Parameters

The numerical values learned during training that define an LLM's behavior. At the end of training, the model's parameters appear as billions or trillions of seemingly random numbers, but when assembled correctly, an LLM trained to predict the next word of internet text can write stories, solve math problems, and generate code (CSET, ["Emergent Abilities in Large Language Models"](https://cset.georgetown.edu/article/emergent-abilities-in-large-language-models-an-explainer/)). Modern frontier models can have hundreds of billions to trillions of parameters.

### Pre-training

The initial training phase where a foundation model processes large volumes of data to learn the structure and patterns that connect meaning across domains (Microsoft, ["What Is a Foundation Model?"](https://www.microsoft.com/en-us/software-development-companies/resources/articles/foundation-model)). Most foundation models use transformer architectures and self-supervised learning techniques during pre-training, which helps them identify patterns and relationships without requiring labeled data. Pre-training gives general capability, while fine-tuning shapes behavior for a specific domain (Toloka, ["Foundation model: Training data deep dive"](https://toloka.ai/blog/the-power-of-foundation-models/)).

### Fine-tuning

The process of further training a pre-trained model on a smaller, domain-specific dataset to adapt it to specific tasks while benefiting from its general capabilities (DataCamp, ["What Are Foundation Models in AI?"](https://www.datacamp.com/blog/introduction-to-foundation-models)). Supervised fine-tuning trains the model on labeled examples, transfer learning freezes early layers and updates only later ones, and continuous pre-training extends the model's general training using domain-specific data.

> **Mix-up: "I trained the AI."** The single most common error in enterprise conversations is the claim "I trained Claude to do X" when what actually happened was a chat session. Training updates model weights through gradient descent, and fine-tuning is a smaller, targeted continuation of that same process. Both produce new parameters. Prompting and in-context learning, by contrast, leave weights completely untouched. The model conditions its predictions on whatever sits in the current context window, and the moment that context is gone, the conditioning is gone with it. Executives who believe their team "trained" a frontier model often also believe the resulting behavior is a durable corporate asset, when in reality it is a prompt that disappears when the session ends or that any other user could replicate (IBM, ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning)).

> **Mix-up: Fine-tuning vs. RAG vs. prompt engineering.** These three are routinely treated as competing answers to the same question, when they are complementary techniques addressing different problems. Prompt engineering shapes the input without touching the model or its data store, and is the fastest and cheapest lever. RAG inserts task-relevant documents into the prompt at inference time, addressing knowledge that is too current, too proprietary, or too voluminous for the weights. Fine-tuning updates the weights themselves on a curated dataset, which is the right tool for locking in a consistent style or format that prompting cannot reliably enforce. The common executive mistake is demanding fine-tuning when the actual problem is a missing knowledge base (which calls for RAG) or an underspecified instruction (which calls for better prompting) (IBM, ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning); Microsoft Learn, ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens)).

### Embeddings

Numerical representations of data, such as text, images, or audio, in which semantic meaning is encoded as vectors (Keymakr, ["Vector Embeddings"](https://keymakr.com/blog/vector-embeddings-explained-semantic-search-llm-integration-guide/)). An embedding is a list of floating-point numbers that captures semantic meaning, such that two pieces of text with similar meaning produce vectors that are close together in vector space (Medium, ["Vector Databases and Embeddings"](https://medium.com/data-science-collective/vector-databases-and-embeddings-the-foundation-of-semantic-search-d7db677af9ae)). For example, in an embedding space, "king" and "queen" sit near each other because of their semantic relationship.

> **Mix-up: Embedding vs. encoding vs. vector.** A vector is the generic mathematical object, an ordered list of numbers. An encoding is any deterministic mapping from data into a structured representation, including simple schemes like one-hot or ASCII. An embedding is a specific kind of learned vector representation, typically dense and low-dimensional, where geometric proximity reflects semantic similarity. All embeddings are vectors and a form of encoding, but not all vectors or encodings are embeddings. The distinction matters when an architecture document says "we will encode the documents" (ambiguous) versus "we will embed the documents into a vector store" (a specific semantic retrieval design) (Milvus, ["How are embeddings different from one-hot encoding?"](https://milvus.io/ai-quick-reference/how-are-embeddings-different-from-onehot-encoding)).

### Vector Database

A specialized data storage system designed to handle embeddings, optimized for fast storage, indexing, and retrieval of high-dimensional vectors (DEV Community, ["Embeddings, Vector Databases, and Semantic Search"](https://dev.to/imsushant12/embeddings-vector-databases-and-semantic-search-a-comprehensive-guide-2j01)). Unlike traditional relational databases, vector databases enable fast similarity searches using metrics like cosine similarity or Euclidean distance, and they are central to RAG architectures and semantic search (Keymakr, ["Vector Embeddings"](https://keymakr.com/blog/vector-embeddings-explained-semantic-search-llm-integration-guide/)).

### Semantic Search

A search technique that understands the intent and contextual meaning behind a query rather than relying on exact keyword matches (DEV Community, ["Understanding Semantic Search"](https://dev.to/derrickryangiggs/understanding-semantic-search-vector-embeddings-and-similarity-search-2ahp)). Both the query and the documents are converted into embeddings using the same model, and similarity is calculated between vectors so that "can't log in" matches an "Authentication Troubleshooting Guide" even when no words overlap (Milvus, ["How do vector embeddings work in semantic search?"](https://milvus.io/ai-quick-reference/how-do-vector-embeddings-work-in-semantic-search); Medium, ["Vector Databases and Embeddings"](https://medium.com/data-science-collective/vector-databases-and-embeddings-the-foundation-of-semantic-search-d7db677af9ae)).

## Prompting and Inference

### Prompt

A structured input designed to instruct, direct, or constrain an LLM's response (Gravitee, ["Prompt Engineering for LLMs"](https://www.gravitee.io/blog/prompt-engineering-for-llms)). A prompt sets context, provides knowledge and restrictions, and tells the model what information matters and what the output should look like. Prompts can include task definitions, context examples, system instructions, and input data.

> **Mix-up: Prompt vs. query vs. question vs. input.** In casual usage these are synonyms, but in technical and contractual contexts they are not. A prompt is the full structured input to the model, typically combining a system message, developer instructions, retrieved context, few-shot examples, conversation history, and the user's latest turn. A query is the narrower retrieval-side concept, the string used to search a vector store or search index. A question is one possible kind of user message inside a prompt. An input is the most generic term. Prompt engineering, query rewriting for RAG, and user-message validation are three different engineering disciplines, and conflating them produces job descriptions and SOWs that no one can deliver against.

### Prompt Engineering

The practice of designing and refining input instructions given to a generative AI model to produce more accurate, relevant, or useful outputs (Wikipedia, ["Prompt engineering"](https://en.wikipedia.org/wiki/Prompt_engineering)). Effective prompt engineering involves understanding how a model interprets language and may include techniques such as few-shot prompting, chain-of-thought prompting, and role assignment.

### System Prompt

A category of instructions that frame the model's role and behavior (for example, "you are a helpful assistant"), distinct from the user's specific task input (Gravitee, ["Prompt Engineering for LLMs"](https://www.gravitee.io/blog/prompt-engineering-for-llms)).

### Zero-shot Prompting

A prompting approach where the model performs a task without seeing any task-specific examples in the prompt, relying entirely on knowledge gained during pre-training and its general understanding of language (Medium, Arash Nicoomanesh, ["Few-Shot and Zero-Shot Learning"](https://medium.com/@anicomanesh/mastering-few-shot-and-zero-shot-learning-in-llms-a-deep-dive-into-cross-domain-generalization-b33f779f5259)). For example, asking an instruction-tuned LLM to classify the sentiment of a sentence with no labeled examples in the prompt relies on zero-shot capabilities. Zero-shot prompting is less resource-intensive than few-shot and works well with instruction-tuned models (Microsoft Learn, ["Zero-shot and few-shot learning"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/zero-shot-learning)). The term is related to but distinct from "zero-shot learning," a pre-LLM concept (coined by Palatucci et al. at NeurIPS 2009) referring to a model's ability to classify instances of classes it never saw during training.

### One-shot Learning

Prompting the model with a single example of the desired input-output pattern before asking it to perform the task (PromptEngineering.org, ["0-Shot vs Few-Shot vs Partial-Shot Examples"](https://promptengineering.org/0-shot-vs-few-shot-vs-partial-shot-examples-in-language-model-learning/)). Studies show the largest performance gain often occurs when moving from zero-shot to one-shot, since even a single example provides context the model can pattern-match against.

### Few-shot Learning

Prompting the model with multiple examples, typically 2 to 10, before the actual task so the model can learn the format and style more effectively (C# Corner, ["What are few-shot, zero-shot, and one-shot learning in LLMs"](https://www.c-sharpcorner.com/article/what-are-few-shot-zero-shot-and-one-shot-learning-in-llms/)). Few-shot prompting consists of a prompt with triples of (input, output) examples that the model uses to infer the task structure (Wei et al., ["Chain-of-Thought Prompting Elicits Reasoning"](https://arxiv.org/abs/2201.11903)). The downside is increased token cost and sensitivity to example selection.

### In-context Learning (ICL)

An emergent capability of LLMs where the model incorporates arbitrary contextual information provided in the input prompt at inference time, without any changes to its parameters (IBM, ["What is In-Context Learning (ICL)?"](https://www.ibm.com/think/topics/in-context-learning)). Few-shot and zero-shot prompting are forms of in-context learning.

> **Mix-up: "The AI is learning from our conversations."** Boards and legal teams frequently raise this as if every keystroke into a chatbot retrains the frontier model. Vendor documentation contradicts this assumption. OpenAI excludes ChatGPT Business, Enterprise, Edu, and API content from training by default, Anthropic does not train on commercial customer inputs by default, and Google's Gemini for Workspace makes the same commitment. Consumer products differ, and the user-facing "Improve the model for everyone" toggle in ChatGPT is the actual lever, not the memory toggle. Data residency and training-use are governed by the contract and the tier, not by whether the chat "felt" like it remembered something (OpenAI, ["Memory FAQ"](https://help.openai.com/en/articles/8590148-memory-faq); Anthropic, [privacy documentation](https://privacy.claude.com/en/articles/10023555-how-do-you-use-personal-data-in-model-training)).

### Chain-of-Thought (CoT) Prompting

A prompt engineering technique that instructs LLMs to show their reasoning by generating intermediate steps before delivering final answers (AWS, ["What Is Chain-of-Thought Prompting?"](https://aws.amazon.com/what-is/chain-of-thought-prompting/)). CoT was introduced by Wei et al. in 2022 and works by combining few-shot prompting with intermediate reasoning, prompting models with triples of (input, chain of thought, output) rather than just input-output pairs. CoT only yields performance gains in models around 100 billion parameters or larger. Smaller models tend to produce illogical chains (LearnPrompting, ["Chain-of-Thought Prompting"](https://learnprompting.org/docs/intermediate/chain_of_thought)).

> **Mix-up: Reasoning vs. thinking vs. chain of thought.** With the rise of o-series and Claude extended-thinking models, executives now ask whether the model "really thinks." Chain of thought is a specific technique that induces intermediate tokens before the final answer. Reasoning models are trained to use long chains of thought by default. Anthropic's own research, "Reasoning models don't always say what they think," shows that the visible chain of thought is not a faithful transcript of the model's internal computation. The model sometimes reaches an answer one way and produces a plausible-looking derivation after the fact. This matters because audit teams treat visible reasoning traces as evidence of how a decision was reached, when in practice the trace is itself a generated artifact that may omit the actual cause of the output.

### Temperature

A parameter for adjusting the output of LLMs that controls the randomness of generated text during inference (IBM, ["What is LLM Temperature?"](https://www.ibm.com/think/topics/llm-temperature)). LLMs predict each next token according to a probability distribution. Temperature modifies this distribution so that lower values make high-probability tokens more likely to be selected, while higher values increase the likelihood of selecting less probable tokens. At temperature 0, sampling effectively becomes greedy decoding (Machine Learning Plus, ["LLM Temperature, Top-P, and Top-K Explained"](https://machinelearningplus.com/gen-ai/llm-temperature-top-p-top-k-explained/)).

> **Mix-up: Temperature equals creativity.** "Turn up the temperature to make it more creative" is common shorthand and misleading. Temperature controls randomness, not creativity. At high values it produces output that is more varied but also more incoherent and more prone to factual errors, because low-probability tokens include both inventive continuations and outright nonsense. Teams that crank temperature up for marketing copy and then complain about hallucinations are using the wrong dial. The more reliable path to varied output is better prompting and example diversity at a moderate temperature (IBM, ["What is LLM Temperature?"](https://www.ibm.com/think/topics/llm-temperature)).

### Top-K Sampling

A filtering step that keeps only the K highest-probability tokens from the model's vocabulary and discards the rest before sampling the next token (Medium, Adithya Giridharan, ["Temperature & Top-K in LLM Inference"](https://medium.com/@AdithyaGiridharan/temperature-top-k-in-llm-inference-what-actually-happens-inside-the-model-60d1769a9dce)). Top-k doesn't change the relative probabilities of surviving tokens. It just cuts the tail.

### Top-P (Nucleus) Sampling

A dynamic alternative to top-K that selects the smallest set of top tokens whose cumulative probability exceeds a threshold p (Medium, Aviral Verma, ["Understanding temperature, top_p, top_k"](https://aviralrma.medium.com/understanding-llm-parameters-c2db4b07f0ee)). A top-p close to 1 includes a large portion of the vocabulary and yields more random output. A top-p close to 0 considers only the very top tokens for more deterministic output.

### Inference

The process of running a trained model to generate outputs. Inference is distinct from training and has different computational characteristics. The decoding phase of LLM inference generates tokens one at a time due to the autoregressive nature of transformer architectures, which makes it memory-bound (arXiv, ["Accelerating LLM Inference Throughput via Asynchronous KV Cache Prefetching"](https://arxiv.org/abs/2504.06319)).

> **Mix-up: Inference vs. training compute.** When boards discuss "AI compute," they typically picture the headline-grabbing training runs that cost hundreds of millions of dollars. The operational reality is different. Training is a one-time or infrequent capital event, while inference is a continuous operating expense that scales with usage and, at production volume, typically dominates total spend. Industry estimates put steady-state inference at roughly 80% of enterprise AI infrastructure cost. The two phases also have very different hardware profiles, with training bottlenecked by floating-point throughput and inter-GPU bandwidth, and inference bottlenecked by memory bandwidth and latency-sensitive scheduling. Treating "GPU spend" as one undifferentiated line item obscures the fact that the levers (quantization, distillation, caching, batching, routing to smaller models) are inference-side (Mirantis, ["Optimizing Inference Costs"](https://www.mirantis.com/blog/inference-costs/)).

### Test-Time Compute

The amount of computational resources spent during inference, particularly when models are allowed to "think" longer before producing an answer (Innovation Endeavors, ["Mechanisms for test-time compute"](https://www.innovationendeavors.com/insights/mechanisms-for-test-time-compute)). Reasoning models like OpenAI o1, DeepSeek R1, and Qwen QwQ implement test-time compute by reasoning at inference time, which has emerged as a new scaling law where greater inference compute produces better answers (SemiAnalysis, ["Scaling Laws"](https://newsletter.semianalysis.com/p/scaling-laws-o1-pro-architecture-reasoning-training-infrastructure-orion-and-claude-3-5-opus-failures)). DeepSeek-R1 matched o1 on reasoning benchmarks by also generating 10 to 100 times more tokens per query than non-reasoning models, reflecting the inference-time compute paradigm both systems use (Introl, ["Inference-Time Scaling"](https://introl.com/blog/inference-time-scaling-research-reasoning-models-december-2025)).

### Reasoning Model

A model that spends time "thinking" before giving an answer, typically by generating extended chain-of-thought reasoning at inference time. OpenAI's o1, released in September 2024, was the first widely available reasoning model and is trained via reinforcement learning to get better at implicit search via chain of thought (LessWrong, ["o1: A Technical Primer"](https://www.lesswrong.com/posts/byNYzsfFmb2TpYFPW/o1-a-technical-primer)). The o-series implements opaque reasoning, where users see that the model is thinking but don't have access to the full reasoning trace (AI Weekly, ["What Is Test-Time Compute?"](https://aiweekly.co/learning-ai/deep-learning/what-test-time-compute-how-ai-models-think-they-answer)).

### KV Cache (Key-Value Cache)

A memory structure in transformer inference that stores intermediate key and value tensors from the attention mechanism so they don't need to be recomputed at each decoding step ([arXiv 2504.06319](https://arxiv.org/abs/2504.06319)). The KV cache grows linearly with context length, and its memory footprint can exceed a single GPU's high-bandwidth memory for large models or long contexts, making it a primary bottleneck for LLM inference.

### Latency

The time delay between a request being sent and the response being received. In LLM inference, latency is heavily influenced by KV cache management and the autoregressive decoding process.

### Throughput

The number of tokens or requests a system can process per unit time. There is a fundamental tradeoff in LLM serving between latency-sensitive decoding and throughput-oriented prefill phases, which has driven trends toward prefill-decode disaggregation across separate GPUs ([arXiv 2510.09665](https://arxiv.org/abs/2510.09665)).

## Training and Alignment

### Reinforcement Learning from Human Feedback (RLHF)

A machine learning technique that uses human feedback to optimize models to align with human preferences (AWS, ["What is RLHF?"](https://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/)). RLHF typically unfolds in three stages: starting with a pre-trained model, collecting human preference data (such as rankings of model outputs), training a separate reward model on those preferences, and then fine-tuning the LLM using reinforcement learning with that reward model (OVHcloud, ["What is RLHF?"](https://www.ovhcloud.com/en/learn/what-is-rlhf/)). The reward model acts as the reward function during the RL fine-tuning phase since humans cannot practically score every step.

### Reinforcement Learning from AI Feedback (RLAIF)

A variant of RLHF that uses a ready-made LLM to mimic the job of human annotators, creating AI-generated preferences instead of human-labeled ones (SuperAnnotate, ["Reinforcement learning with human feedback"](https://www.superannotate.com/blog/rlhf-for-llm)). On tasks like summarization and crafting helpful or non-offensive dialogue, RLAIF keeps up with and sometimes outperforms RLHF.

### Supervised Fine-Tuning (SFT)

A training stage where the model is fine-tuned on a small dataset of high-quality human-written answers to align its outputs with those answers ([arXiv 2504.03784](https://arxiv.org/abs/2504.03784)). SFT typically precedes RLHF in the training pipeline.

### Direct Preference Optimization (DPO)

A method that fine-tunes a language model to fit human feedback without the explicit reward model and reinforcement learning loop used in PPO-based RLHF (SuperAnnotate, ["Direct Preference Optimization"](https://www.superannotate.com/blog/direct-preference-optimization-dpo)). Results show DPO matches or exceeds RLHF on tasks like summarization while being substantially simpler to implement.

### Alignment

The broader research area focused on ensuring AI systems behave in accordance with human values and intentions. Alignment includes techniques like RLHF, Constitutional AI, and DPO, and quality control matters most for high-stakes use cases (Toloka, ["LLM alignment to human values and goals"](https://toloka.ai/blog/llm-alignment-to-human-values-and-goals/)).

### Constitutional AI (CAI)

An alignment approach developed by Anthropic that gives an AI system a set of principles (a "constitution") against which it can evaluate its own outputs (Anthropic, ["Constitutional AI: Harmlessness from AI Feedback"](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback)). Rather than relying solely on human feedback, the model critiques and refines its own responses based on predefined principles, then trains on the self-generated preference data. Anthropic released a new constitution for Claude in January 2026 that defines a four-tier priority structure: safety, ethical behavior, compliance with guidelines, and helpfulness (AI with Suny, ["Anthropic's New AI Constitution"](https://www.aiwithsuny.com/p/anthropic-constitution)).

### Hallucination

When AI models generate text that appears credible and authoritative but is not grounded in accurate facts or evidence (Glean, ["Understanding LLM hallucinations"](https://www.glean.com/perspectives/when-llms-hallucinate-in-enterprise-contexts-and-how-contextual-grounding)). Hallucinations can range from outputs with fabricated specifics layered on a correct topic to entirely invented claims. They emerge from the model's pattern-matching capabilities: the system produces what statistically "should" come next based on training data, not what actually exists in reality. LLMs are designed to predict tokens given previous tokens and have no inherent understanding of the limits of their own knowledge.

> **Mix-up: Hallucination vs. lying vs. being wrong.** Non-technical users often say "the model lied to me," which anthropomorphizes the system and invites the wrong remediation. A hallucination is fluent and plausible output unsupported by training data or external evidence. The model is not concealing a true answer it knows. It is producing the statistically likely continuation of the prompt without any internal mechanism for verifying truth. Recent academic work formalizes this as an inevitable property of next-token prediction rather than a bug to be fully patched. The remediation is grounding in trusted sources, retrieval, and human review, not prompt-level accusations or threats (IBM, ["What are AI hallucinations?"](https://www.ibm.com/think/topics/hallucination); arXiv 2401.11817, ["Hallucination is Inevitable"](https://arxiv.org/abs/2401.11817)).

### Grounding

Connecting model outputs to real-world facts or trusted data sources so responses are based on verifiable information rather than just learned patterns (Aisera, ["LLM Grounding"](https://aisera.com/blog/llm-grounding/)). A strict definition from Lee and colleagues in 2024 requires that, given some contextual information, the LLM uses all essential knowledge from that context and adheres to its scope, without hallucinating any information.

### Retrieval-Augmented Generation (RAG)

An architecture for optimizing LLM performance by connecting the model with external knowledge bases, allowing it to reference authoritative information outside its training data before generating a response (IBM, ["What is RAG?"](https://www.ibm.com/think/topics/retrieval-augmented-generation); AWS, ["What is RAG?"](https://aws.amazon.com/what-is/retrieval-augmented-generation/)). The term was coined by Patrick Lewis and colleagues in a 2020 paper. A typical RAG system consists of a knowledge base, a retriever that searches the knowledge base for relevant data, an integration layer that constructs a new prompt with retrieved context, and a generator (the LLM) that produces the final output.

### Memory (Conversational)

Persistent storage features in consumer AI products that recall facts about the user across sessions. OpenAI's Memory FAQ documents that ChatGPT memory is an engineered retrieval layer outside the model: salient facts from prior chats are stored against the user's account and re-injected into the system prompt at the start of new sessions. Claude offers similar features.

> **Mix-up: Memory vs. context vs. training data.** Users describe ChatGPT or Claude as "remembering" them and infer that the model is learning from their conversations. Three different time horizons are at play. Training data shapes the weights once and permanently. The context window holds information only for the current request. Memory features persist user-scoped facts across sessions without altering the underlying model. The weights of GPT-4o or Claude Sonnet do not change because you told ChatGPT you are vegetarian. Conflating these leads to bad governance decisions, such as assuming that turning off memory protects proprietary data from being absorbed into a future model release when the relevant control is actually the data-training opt-out (OpenAI, ["Memory FAQ"](https://help.openai.com/en/articles/8590148-memory-faq)).

### Guardrails

Safeguards designed to monitor model inputs and outputs to detect and block potentially harmful content (Anthropic, ["Next-generation Constitutional Classifiers"](https://www.anthropic.com/research/next-generation-constitutional-classifiers)). Guardrails span input screening, content filtering, ethical prompt engineering, and continuous monitoring of outputs for jailbreak attempts.

### Jailbreak

A technique that circumvents an LLM's safety guardrails to elicit harmful information. Jailbreaks attack the model's alignment layer, where a user crafts inputs that cause the model to violate its own safety policies and produce content it was trained to refuse.

### Prompt Injection

An attack on the surrounding application, where untrusted content (a web page being summarized, a document being analyzed, an email being processed) carries instructions that the model follows as if they came from the developer, causing it to leak data, call tools, or override business logic. OWASP's 2025 LLM Top 10 lists prompt injection as LLM01, the top risk.

> **Mix-up: Jailbreak vs. prompt injection.** These are often used interchangeably in press coverage, but the defenses are different. Jailbreak attacks the model's alignment, and defenses live in RLHF, content filters, and constitutional classifiers. Prompt injection attacks the application around the model, and defenses live in input validation, output handling, tool-call authorization, and instruction-hierarchy enforcement. A CAIO who treats them as the same category will under-invest in one or the other ([OWASP GenAI Top 10, 2025](https://genai.owasp.org/)).

### Bias

A model's tendency to produce outputs that systematically favor or disfavor certain groups, outputs, or framings. NIST Special Publication 1270 distinguishes at least three technical meanings: systemic bias from historical inequities in training data, statistical and computational bias from non-representative sampling or algorithmic choices, and human cognitive bias introduced by developers and users.

> **Mix-up: "The model is biased."** "Bias" in everyday speech means unfairness toward a group, but in ML it has at least three distinct technical meanings. A model can be statistically biased (poorly calibrated on a subgroup) without being unfair in the colloquial sense, and it can be socially biased even when its statistics look balanced. Treating "bias" as a single complaint produces single-point remediations like "add more data," when NIST recommends layered controls across pre-processing, in-processing, post-processing, and governance. Requiring teams to name which kind of bias they are mitigating raises the quality of the conversation immediately (NIST SP 1270, ["Towards a Standard for Identifying and Managing Bias in Artificial Intelligence"](https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence)).

## Architecture Variants

### Mixture of Experts (MoE)

An architectural pattern for neural networks that splits the computation of a layer or operation into multiple "expert" subnetworks (NVIDIA, ["Applying Mixture of Experts in LLM Architectures"](https://developer.nvidia.com/blog/applying-mixture-of-experts-in-llm-architectures/)). In an MoE-based LLM, each feed-forward sub-layer in the decoder-only transformer is replaced with an MoE layer containing several feed-forward networks. A routing mechanism dynamically selects specific experts for each input token, activating only a subset of the overall parameters. Mistral's Mixtral 8x7B has eight expert feed-forward sub-networks per MoE layer, with two routed to per token. Because attention and embedding layers are shared rather than duplicated across experts, the total parameter count is approximately 47 billion (not the 56 billion the "8x7B" name suggests), with roughly 13 billion active during inference (Mistral, ["Mixtral of Experts,"](https://arxiv.org/abs/2401.04088) [arXiv:2401.04088](https://arxiv.org/abs/2401.04088); Cameron Wolfe, ["Mixture-of-Experts (MoE) LLMs"](https://cameronrwolfe.substack.com/p/moe-llms)). MoE delivers higher compute efficiency than dense LLMs at the same parameter count.

### Decoder-Only Architecture

The architecture used by nearly all autoregressive LLMs, composed of transformer blocks containing masked self-attention and feed-forward sub-layers. GPT and most modern LLMs use this pattern, which is optimized for generative tasks (Label Your Data, ["LLM Architecture"](https://labelyourdata.com/articles/llm-fine-tuning/llm-architecture)).

### Encoder-Decoder Architecture

An architecture commonly used for tasks like translation, where one component encodes the input into a representation and another decodes that representation into output. T5, BART, and FLAN-T5 are classic encoder-decoder LLMs. SAM (Segment Anything Model) uses encoder-decoder for segmentation, with an image encoder, prompt encoder, and mask decoder. CLIP, by contrast, uses a dual-encoder design (parallel image and text encoders trained with contrastive loss to align them in a shared embedding space) rather than encoder-decoder (Radford et al., ["Learning Transferable Visual Models From Natural Language Supervision,"](https://arxiv.org/abs/2103.00020) 2021).

### Multimodal Model

A foundation model that combines language and vision (or other modalities) so it can process and connect multiple data types such as text, images, audio, and video (Iguazio, ["What are Foundation Models"](https://www.iguazio.com/glossary/foundation-models/); Agility at Scale, ["Foundation Models vs. Large Language Models"](https://agility-at-scale.com/ai/architecture/foundation-models-and-large-language-models/)). GPT-4V and Gemini are examples of large multimodal models.

> **Mix-up: Multimodal vs. multi-model.** These near-homophones get swapped in slide decks regularly. A multimodal model is a single model that natively ingests and produces multiple input or output types. A multi-model system is an architecture that orchestrates several different models, typically routing requests among them or chaining their outputs. GPT-4o is multimodal. An enterprise stack that uses Claude for drafting, a small fine-tuned model for classification, and an embedding model for retrieval is multi-model. Confusing the two leads to procurement errors, since "we need multimodal" is solved by a single vendor while "we need multi-model" is an integration and routing problem.

### Diffusion Model

A class of generative AI that creates new images, videos, or audio by starting with random noise and progressively removing it through learned denoising steps (Articsledge, ["What are Diffusion Models?"](https://www.articsledge.com/post/diffusion-models)). Diffusion models work in two phases: forward diffusion (gradually adding noise to training data) and reverse diffusion (learning to remove that noise). They power Stable Diffusion, DALL-E 2/3, Midjourney, Imagen, and Sora.

### Generative Adversarial Network (GAN)

A generative model introduced by Ian Goodfellow in 2014 in which two networks compete: one generates synthetic samples while the other distinguishes generated samples from real ones (Sapien, ["GANs vs. Diffusion Models"](https://www.sapien.io/blog/gans-vs-diffusion-models-a-comparative-analysis)). Through adversarial training, the generator learns to produce realistic outputs. GANs often struggle with "mode collapse," a limitation diffusion models avoid through gradual data smoothing.

## Efficiency and Compression

### Low-Rank Adaptation (LoRA)

A parameter-efficient fine-tuning method that freezes the pre-trained model's weights and injects small trainable low-rank matrices into the layers, reducing the number of trainable parameters by orders of magnitude (Medium, [Sulbha Jain](https://sulbhajain.medium.com/efficient-llm-fine-tuning-with-lora-0f650497da8c); Databricks, ["Efficient Fine-Tuning with LoRA"](https://www.databricks.com/blog/efficient-fine-tuning-lora-guide-llms)). LoRA typically adds less than 1% of the model's parameters as adapters while preserving most of the fine-tuning quality.

### QLoRA

An extension of LoRA that enables fine-tuning on quantized weights, backpropagating gradients through a frozen, 4-bit quantized pre-trained model into low-rank adapters (Hopsworks, ["Parameter-Efficient Fine-Tuning"](https://www.hopsworks.ai/dictionary/parameter-efficient-fine-tuning-of-llms)). The QLoRA paper reports it can fine-tune a 65 billion parameter model on a single 48GB GPU while preserving full 16-bit fine-tuning task performance.

### Parameter-Efficient Fine-Tuning (PEFT)

A family of methods that fine-tune a small subset of parameters in a pre-trained LLM while keeping the bulk of the model frozen ([Hopsworks](https://www.hopsworks.ai/dictionary/parameter-efficient-fine-tuning-of-llms); IBM, ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning)). PEFT methods are classified into selective methods, reparameterization methods like LoRA, and additive methods.

### Quantization

The process of reducing the precision or bit-width of the numerical values used to represent model parameters, typically from 32-bit floating-point down to 8-bit integers or lower (Medium, Sweety Tripathi, ["What is Quantization and Distillation of Models?"](https://medium.com/aimonks/what-is-quantization-and-distillation-of-models-a67e3a2dc325)). Lower precision reduces memory requirements and improves inference speed. Post-training quantization is applied after training is complete.

### Knowledge Distillation

A model compression technique where knowledge from a large, complex "teacher" model is transferred to a smaller "student" model that learns to approximate the teacher's behavior with fewer computational resources (Exxact, ["What is LLM Distillation vs Quantization"](https://www.exxactcorp.com/blog/deep-learning/what-is-llm-distillation-vs-quantization); BentoML, ["LLM distillation"](https://www.bentoml.com/llm/getting-started/llm-distillation)). The student model learns from the "soft" probability distributions of the teacher, which contain richer information than simple correct/incorrect labels. DeepSeek-R1's distillation produced 1.5B, 7B, 8B, 14B, 32B, and 70B variants that transferred reasoning ability to smaller models.

### Pruning

A model compression technique that reduces size or complexity by removing unnecessary or redundant parameters (Medium, Sasirekha Cota, ["Understanding Compression of Large Language Models"](https://medium.com/@sasirekharameshkumar/understanding-compression-of-large-language-models-2ee3b8a350a2)). Sparsity is one form, replacing near-zero values with zero.

## Agentic Systems

### AI Agent

A system or program capable of autonomously performing tasks on behalf of a user or another system by designing its workflow and using available tools (IBM, ["What are Agentic Workflows?"](https://www.ibm.com/think/topics/agentic-workflows)). AI agents combine LLMs for reasoning and decision-making with tools for real-world interaction, and can complete multi-step tasks with limited human involvement (Weaviate, ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows)).

> **Mix-up: Agent vs. chatbot vs. assistant vs. copilot.** These terms have drifted under marketing pressure, but the engineering distinctions still matter for risk. A chatbot is conversation-first and reactive, answering questions inside its own window. A copilot, in the sense Microsoft and GitHub popularized, is embedded inside an existing application and makes contextual suggestions the human accepts, edits, or rejects. An assistant is the broadest term, typically denoting a general-purpose conversational helper. An agent is the category with real autonomy: it plans multi-step workflows, calls tools and APIs, and takes actions in external systems with limited human approval per step. The risk profile rises across that progression, because an agent can move money, send email, and modify records, while a chatbot can only generate text. OWASP's 2025 LLM Top 10 added new categories specifically because agentic systems expand the attack surface.

### Agentic Workflow

A series of connected steps dynamically executed by an agent (or series of agents) to achieve a specific task or goal (Weaviate, ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows)). Four design patterns commonly seen are reflection (the LLM examines its own work), tool use (the LLM uses tools for information gathering or action), planning (the LLM creates and executes a multi-step plan), and multi-agent collaboration (Alvarez & Marsal, ["Ready for AI Automation?"](https://www.alvarezandmarsal.com/insights/ready-ai-automation-use-large-language-model-agentic-workflow-power-your-business)).

### Tool Use / Function Calling

A feature that allows LLMs to call external program functions or tools to interact with external systems, retrieve new data, or execute tasks (Modular Docs, ["Function calling and tool use"](https://docs.modular.com/max/serve/function-calling/)). The model is given a list of available functions described with schemas, and when relevant, it outputs a structured request to invoke one with appropriate arguments. Function calling is what makes agentic AI applications possible.

### Model Context Protocol (MCP)

An open standard developed by Anthropic and released in November 2024 that provides a universal method for connecting AI assistants to external data sources and systems (Anthropic, ["Introducing the Model Context Protocol"](https://www.anthropic.com/news/model-context-protocol); Wikipedia, ["Model Context Protocol"](https://en.wikipedia.org/wiki/Model_Context_Protocol)). MCP defines a standardized framework for integrating AI systems with external data sources and tools, and uses three core primitives: tools (executable functions), resources (file-like structured data), and prompts (predefined templates). In March 2025, OpenAI officially adopted MCP across its products including the ChatGPT desktop app.

### Memory (Agent Context)

In agentic systems, memory refers to the ability of agents to retain context, learn from past actions, and adapt over time, combining short-term context with long-term memory that persists across steps and sessions (Weaviate, ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows)). Short-term memory uses in-context learning while long-term memory typically uses external vector stores with fast retrieval.

## Scaling and Emergence

### Scaling Laws

Empirical relationships showing that model performance improves in predictable power-law fashion as model size (parameters), dataset size, and compute budget scale up (Medium, LM Po, ["Scaling Laws and Emergent Abilities in LLMs"](https://medium.com/@lmpo/scaling-laws-and-emergent-abilities-in-llms-a02d6e98bb14)). The Kaplan et al. (2020) scaling laws were succeeded by Chinchilla scaling, which suggested approximately 20 tokens of training data per parameter for compute-optimal training.

### Emergent Abilities

Capabilities that appear suddenly and unpredictably as models scale, where tasks impossible at smaller parameter counts become achievable past a certain threshold (Medium, Michael Kim, ["Week 7: Scaling Laws and Emergent Abilities"](https://medium.com/@kimminwoo190/large-language-models-exhibit-predictable-performance-improvements-as-they-scale-yet-they-also-2c7987990678)). Three-digit addition is a commonly cited example, where LLMs could not perform reliably until reaching a certain scale, at which point performance jumped sharply (CSET, ["Emergent Abilities in Large Language Models"](https://cset.georgetown.edu/article/emergent-abilities-in-large-language-models-an-explainer/)). Some researchers dispute that LLMs exhibit truly sudden changes, arguing that emergent abilities can appear only under specific metrics.

### Artificial General Intelligence (AGI)

A loosely defined term for AI with flexible, general intelligence comparable to or beyond human intelligence (IBM, ["What is Artificial General Intelligence?"](https://www.ibm.com/think/topics/artificial-general-intelligence)). Gary Marcus defined AGI as "shorthand for any intelligence that is flexible and general, with resourcefulness and reliability comparable to (or beyond) human intelligence." Whether scaling LLMs alone is a viable path to AGI is hotly debated, and benchmarks like ARC-AGI by François Chollet are designed to test flexible reasoning beyond training distribution.

> **Discussion: AI 2027 and the AGI timeline as a planning input.** The question of when AGI arrives is no longer abstract. The CEOs of OpenAI, Google DeepMind, and Anthropic have all publicly predicted that AGI will arrive within the next five years, and Sam Altman has said OpenAI is targeting "superintelligence in the true sense of the word" (AI Futures Project, ["AI 2027"](https://ai-2027.com/)). In April 2025, former OpenAI researcher Daniel Kokotajlo and collaborators published *AI 2027*, a detailed scenario forecast describing one plausible path from current models through autonomous AI systems capable of recursive self-improvement. The report presents two endings: a "race" scenario in which competitive pressure between US labs and between the US and China leads to catastrophic loss of human control, and a "slowdown" scenario in which coordinated action averts disaster (Wikipedia, ["AI Futures Project"](https://en.wikipedia.org/wiki/AI_Futures_Project)). It was read by over a million people in its first weeks, including U.S. Vice President JD Vance, and has been adapted into tabletop wargames used by policymakers (80,000 Hours, ["Daniel Kokotajlo on AI 2027"](https://80000hours.org/podcast/episodes/daniel-kokotajlo-ai-2027-updates-china-robot-economy/)). Kokotajlo has since revised his personal median forecast to around 2030, with significant uncertainty, while the team's model-driven median has shifted back about 1.5 years from the original 2027 superhuman-coder target (notably informed by a METR study suggesting AI coding assistants may slow experienced programmers despite the programmers' subjective impressions of being sped up), and the team's planned follow-up, *AI 2030*, will use somewhat longer timelines while retaining the core dynamic that competitive pressure systematically erodes safety margins.
>
> Whether or not any specific timeline holds, companies are making capital allocation decisions as if transformative AI is imminent. Combined 2026 capital expenditure from Microsoft, Alphabet, Amazon, Meta, and Oracle is projected at $660 to $725 billion, nearly double 2025 levels, with the majority directed at AI compute and data centers (Futurum, ["AI Capex 2026"](https://futurumgroup.com/insights/ai-capex-2026-the-690b-infrastructure-sprint/); Statista, ["Big Tech's AI Spending to Reach $725 Billion in 2026"](https://www.statista.com/chart/35046/capital-expenditure-of-meta-alphabet-amazon-and-microsoft/)). Meta CEO Mark Zuckerberg framed the decision explicitly as a wager on AGI, telling analysts that aggressive front-loading prepares the company "for the most optimistic case" and that the downside is simply slowing builds later (IEEE ComSoc Technology Blog, ["AI spending boom accelerates"](https://techblog.comsoc.org/2025/11/01/ai-spending-boom-accelerates-big-tech-to-invest-invest-an-aggregate-of-400-billion-in-2025-more-in-2026/)). UBS projects global AI capex of $1.3 trillion by 2030. The three leading labs have also published voluntary risk-mitigation frameworks tied to capability thresholds, which reflect internal acknowledgment that dangerously capable systems require operational controls today rather than at some future date. Anthropic's Responsible Scaling Policy (now v3.0, February 2026) defines AI Safety Levels modeled on US biosafety standards and was triggered to ASL-3 in May 2025 over chemical and biological misuse risks (Anthropic, ["Responsible Scaling Policy"](https://www.anthropic.com/responsible-scaling-policy); OpenDataScience, ["Anthropic Updates RSP"](https://opendatascience.com/anthropic-updates-responsible-scaling-policy-to-strengthen-ai-risk-governance/)). OpenAI's Preparedness Framework (updated April 2025) tracks frontier capabilities by risk tier, and Google DeepMind operates a Frontier Safety Framework with an internal AGI Safety Council (EA Forum, ["We read every labs safety plan so you don't have to: 2025 edition"](https://forum.effectivealtruism.org/posts/fHWtYTyahQoSsfzke/we-read-every-labs-safety-plan-so-you-don-t-have-to-2025)).
>
> For a CAIO, the practical implication is that AGI timelines are an input to vendor selection, contract length, and workforce planning even for those skeptical of the most aggressive forecasts. The base rate of frontier capability surprises has been high (chain-of-thought reasoning, multimodal models, agentic tool use, and dedicated reasoning models all arrived faster than mainstream expectations), and the asymmetry of being underprepared versus over-prepared favors taking the question seriously. The broader societal implications (cognitive labor displacement, concentration of capability among a small number of labs, US-China security dynamics, and the unsolved alignment problem) are now active topics in regulatory bodies including the EU AI Act, California SB 53, and the UK AI Safety Institute, and they will continue to shape the contractual and compliance environment in which enterprise AI is deployed regardless of when (or whether) AGI in the strict sense actually arrives.

### Artificial Superintelligence (ASI)

A theoretical AI surpassing human intelligence broadly. AGI is a prerequisite for ASI, but superintelligence is not required for AGI. An AI with capabilities identical to an average person would qualify as AGI but not ASI (IBM, ["What is Artificial General Intelligence?"](https://www.ibm.com/think/topics/artificial-general-intelligence)).

## Infrastructure

### GPU (Graphics Processing Unit)

Specialized accelerators that have become the dominant hardware for training and inference of LLMs due to their architectural efficiency in memory bandwidth utilization and parallel computation ([arXiv 2504.06319](https://arxiv.org/abs/2504.06319)). NVIDIA GPUs (notably the A100, H100, and B200) currently lead the market for AI workloads.

### TPU (Tensor Processing Unit)

Google's custom-built accelerators designed specifically for machine learning workloads.

### Hyperscaler

The global cloud providers (AWS, Microsoft Azure, and Google Cloud Platform) that deliver global scale and integrated services across compute, storage, and networking for a wide variety of workloads (Cisco, ["What Is Neocloud?"](https://www.cisco.com/site/us/en/learn/topics/computing/what-is-neocloud.html); Equinix, ["What Is a Neocloud?"](https://blog.equinix.com/blog/2025/10/14/what-is-a-neocloud/)). Hyperscalers handle traditional infrastructure modernization but face challenges providing rapid, cost-effective access to GPU-dense AI clusters. They are sometimes described as "CPU clouds" because their architecture is designed around general-purpose compute (RCR Wireless, ["What defines neoclouds"](https://rcrtech.com/programs/rack-to-ran/neoclouds-hyperscalers/)).

### Neocloud

A newer category of cloud providers that emerged in late 2024 and gained traction in 2025, purpose-built for AI-specific workloads with specialized GPU infrastructure at lower cost than hyperscalers (Equinix, ["What Is a Neocloud?"](https://blog.equinix.com/blog/2025/10/14/what-is-a-neocloud/)). Neoclouds offer GPU-as-a-Service, optimized storage, data pipelines, and inference with transparent hourly pricing. Examples include CoreWeave, Crusoe, Lambda Labs, Nebius, Nscale, and Vultr (Data Center Knowledge, ["Neoclouds vs. Hyperscalers"](https://www.datacenterknowledge.com/ai-data-centers/neoclouds-vs-hyperscalers-will-ai-s-specialized-clouds-prevail-)). Uptime Institute analysis found that renting an NVIDIA H100 GPU via a hyperscaler could cost around $98 per hour versus $34 at a neocloud, a 66% saving (STL Partners, ["Navigating AI Infrastructure"](https://stlpartners.com/articles/edge-computing/can-neoclouds-challenge-the-hyperscale-status-quo/)).

### GPU-as-a-Service (GPUaaS)

A cloud delivery model centered on renting GPU compute by the hour, the core offering of neocloud providers. As of 2025, more than 130 active GPUaaS companies have entered the market (STL Partners, ["GPU as a Service"](https://stlpartners.com/articles/data-centres/gpu-as-a-service/)).

### Bare-metal

A deployment model where customers get direct access to physical hardware rather than virtualized resources. Bare-metal orchestration avoids the measurable latency that virtualization adds to compute and networking tasks (Voltage Park, ["What are Neoclouds"](https://www.voltagepark.com/blog/neoclouds-the-next-generation-of-ai-infrastructure)).

### NVLink / NVSwitch

NVIDIA's high-bandwidth intranode interconnects that allow GPUs in a cluster to communicate without the hop penalties of traditional split-rack setups (Voltage Park, ["What are Neoclouds"](https://www.voltagepark.com/blog/neoclouds-the-next-generation-of-ai-infrastructure)).

### High-Bandwidth Memory (HBM)

The memory technology used on modern AI accelerators that determines how much model state can be held on-chip. When HBM becomes the bottleneck, systems must reduce batch size, shorten context, or accept higher latency ([arXiv 2602.00328](https://arxiv.org/abs/2602.00328)).

## Frameworks, Platforms, and Runtimes

This section covers the open-source frameworks, cloud platforms, gateways, and runtimes an AI professional is expected to recognize by name. Most are interoperable and frequently appear together in production stacks.

### Orchestration Frameworks

**LangChain.** An open-source orchestration framework, available in Python and JavaScript, for building applications and agents powered by LLMs (IBM, ["What is LangChain?"](https://www.ibm.com/think/topics/langchain)). It provides a standard interface for chat models, embeddings, vector stores, and tools, along with prebuilt agent architectures so developers can chain LLM calls, retrievers, and external systems without writing the integration code themselves. It is the most widely adopted general-purpose LLM application framework and is maintained by LangChain, Inc.

**LangGraph.** A lower-level agent orchestration framework and runtime from the LangChain team, designed for building stateful, long-running agents as explicit graphs of nodes and edges (LangChain docs, ["LangGraph overview"](https://docs.langchain.com/oss/python/langgraph/overview)). It focuses on durable execution, streaming, persistence, human-in-the-loop checkpoints, and cyclical multi-agent control flow. Teams reach for LangGraph when they need fine-grained control over agent state and reliability beyond what a prebuilt ReAct loop provides.

**LlamaIndex.** An open-source Python and TypeScript framework focused on connecting LLMs to private and enterprise data, with deep capabilities for retrieval-augmented generation and agentic document processing (LlamaIndex, ["LlamaIndex is more than a RAG framework"](https://developers.llamaindex.ai/python/framework/)). It provides data connectors, parsers, indexes, retrievers, query engines, and workflows tuned for ingestion and search use cases. Relative to LangChain, LlamaIndex is more opinionated and specialized for data-grounded applications.

**Haystack.** An open-source Python framework from the German company deepset for building production-grade search, retrieval-augmented generation, and agent applications (deepset, ["Haystack NLP"](https://docs.haystack.deepset.ai/)). It uses a pipeline and component model that composes retrievers, rankers, document stores, generators, and tools into customizable workflows. Haystack is most often chosen by teams whose primary requirement is high-quality retrieval over enterprise documents.

**Semantic Kernel.** Microsoft's open-source SDK for integrating LLMs into applications written in C#, Python, or Java (Microsoft Learn, ["Semantic Kernel overview"](https://learn.microsoft.com/en-us/semantic-kernel/overview/)). It is a middleware that orchestrates prompts, plugins, memory, planners, and agents, and it interoperates with OpenAI, Azure OpenAI, Hugging Face, and other model providers. Semantic Kernel remains active in its GitHub repository, but with the April 2026 GA of Microsoft Agent Framework, Microsoft positions Agent Framework as the recommended path for new agent development in the .NET and Azure ecosystem.

**DSPy.** An open-source framework from the Stanford NLP group for programming language models rather than hand-crafting prompts ([DSPy documentation](https://dspy.ai/)). Developers define inputs, outputs, and metrics declaratively using "signatures" and "modules," and a DSPy "optimizer" then compiles the program by automatically tuning instructions, few-shot examples, and prompt structures against the chosen metric.

**AutoGen.** An open-source multi-agent framework originally developed by Microsoft Research that introduced patterns such as conversable agents, GroupChat, and event-driven agent runtimes (GitHub, [microsoft/autogen](https://github.com/microsoft/autogen)). As of 2026 the project is in maintenance mode (bug fixes and critical security patches only), with its capabilities consolidated into Microsoft Agent Framework for production workloads.

**Microsoft Agent Framework.** Microsoft's open-source SDK and runtime for building single and multi-agent systems across .NET and Python, released as version 1.0 GA on April 3, 2026 (Microsoft DevBlogs, ["Microsoft Agent Framework Version 1.0"](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)). It unifies the foundations of Semantic Kernel with the multi-agent orchestration patterns of AutoGen into a single framework with stable APIs, long-term support, and native support for the Model Context Protocol (MCP) and Agent-to-Agent (A2A) protocol. Microsoft positions it as the successor path for new agent development in the .NET and Azure ecosystem.

**CrewAI.** An open-source Python framework for orchestrating role-playing, autonomous AI agents that collaborate as a "crew" to complete tasks ([CrewAI documentation](https://docs.crewai.com/en/quickstart)). Developers define agents with specific roles, goals, and tools, then assemble them into crews that execute work through sequential, hierarchical, or event-driven flows.

**Pydantic AI.** A type-safe Python agent framework built by the team behind Pydantic, the validation library that underpins the OpenAI, Anthropic, Google, and LangChain SDKs ([Pydantic AI documentation](https://ai.pydantic.dev/)). It treats LLM interactions as structured, validated function calls where outputs conform to Pydantic models, with first-class support for dependency injection, tools, streaming, and multi-agent patterns.

### Cloud AI Platforms

**Amazon Bedrock.** AWS's fully managed, serverless service for building generative AI applications on top of foundation models from providers including Anthropic, Meta, Mistral AI, Cohere, AI21, Stability AI, OpenAI, DeepSeek, and Amazon itself, all behind a single API ([AWS Bedrock documentation](https://docs.aws.amazon.com/bedrock/)). Bedrock adds enterprise capabilities such as model evaluation, fine-tuning, Knowledge Bases for RAG, Agents, Guardrails for content safety, and tight integration with the rest of AWS.

**Amazon SageMaker.** AWS's broader, longer-established machine learning platform covering the full lifecycle of training, tuning, deploying, and monitoring custom ML and deep learning models, including foundation models brought to the platform through JumpStart and SageMaker HyperPod (AWS blog, ["Get started with NVIDIA NIM on Amazon SageMaker"](https://aws.amazon.com/blogs/machine-learning/get-started-with-nvidia-nim-inference-microservices-on-amazon-sagemaker/)). Unlike Bedrock, which exposes managed foundation models behind a unified API, SageMaker gives direct control over compute, containers, distributed training, and inference endpoints. Many enterprise stacks use both.

**Azure OpenAI Service and Azure AI Foundry.** Azure OpenAI Service provides enterprise-grade access to OpenAI's GPT, embedding, image, and multimodal models on Azure infrastructure (Microsoft Learn, ["Upgrade Azure OpenAI"](https://learn.microsoft.com/en-us/azure/foundry/how-to/upgrade-azure-openai)). Azure AI Foundry (formerly Azure AI Studio) is the broader unified platform-as-a-service for building, customizing, deploying, governing, and monitoring AI agents and applications, exposing a multi-vendor model catalog. Azure OpenAI is the starting point for direct API access to OpenAI models, while Foundry is recommended for multi-model development.

**Google Vertex AI.** Google Cloud's unified, fully managed platform for building, deploying, and scaling generative AI applications and traditional ML models (Google Cloud, ["Vertex AI"](https://docs.cloud.google.com/vertex-ai/docs)). Through Vertex AI Model Garden, customers access over 200 models including Gemini, Imagen, Veo, Anthropic's Claude, and open-source models like Llama and Gemma, alongside MLOps tools.

**Google AI Studio.** Google's free, browser-based workspace for prompting, prototyping, and obtaining API keys for the Gemini models through the Gemini Developer API. It is targeted at individual developers and rapid experimentation, with a lighter feature set than Vertex AI. A common pattern is to validate ideas in AI Studio and then migrate to Vertex AI for production.

**NVIDIA NIM.** A set of prebuilt, containerized inference microservices, part of NVIDIA AI Enterprise, for deploying optimized AI models on NVIDIA GPU infrastructure (NVIDIA, ["NIM Microservices"](https://docs.nvidia.com/nim/index.html)). Each NIM bundles a foundation model with optimized inference engines such as TensorRT-LLM, vLLM, and SGLang, plus OpenAI-compatible APIs.

**IBM watsonx.** IBM's enterprise AI and data platform, introduced in 2023, consisting of watsonx.ai (a studio for foundation models including IBM's Granite family), watsonx.data (an open data lakehouse), and watsonx.governance (model risk and lifecycle governance) (IBM, ["watsonx"](https://www.ibm.com/docs/en/watsonx/w-and-w/2.1.0?topic=overview-watsonx)). It is positioned for regulated industries that need to bring AI to private enterprise data with strong governance. Customer prompts and tuning data are not used to train IBM's base models.

**Databricks Mosaic AI.** Databricks' suite for building, deploying, evaluating, and governing AI agent systems and ML models on the Databricks Data Intelligence Platform (Databricks, ["Model Serving"](https://www.databricks.com/product/model-serving)). Mosaic AI Model Serving provides a unified, OpenAI-compatible API for hosting Databricks-managed foundation models, fine-tuned variants, custom ML models, and external models from providers like OpenAI and Anthropic.

**Snowflake Cortex.** A suite of AI features built natively into the Snowflake Data Cloud that lets analysts and developers invoke LLMs, search, and agentic workflows directly through SQL and Python on governed Snowflake data (Snowflake, ["Cortex AISQL"](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql)). AI SQL functions like AI_COMPLETE, AI_CLASSIFY, AI_EXTRACT, AI_EMBED, and AI_SUMMARIZE_AGG provide access to models from Anthropic, Meta, Mistral, OpenAI, and DeepSeek. Models run inside the Snowflake security perimeter.

### Model Gateways and Routers

**LiteLLM.** An open-source Python SDK and proxy server, maintained by BerriAI, that exposes more than 100 LLM provider APIs behind a single OpenAI-compatible interface ([LiteLLM documentation](https://docs.litellm.ai/)). Deployed as a self-hosted gateway, it adds centralized authentication with virtual API keys, per-team budgets and rate limits, cost tracking, logging, guardrails, load balancing, and automatic fallbacks.

**OpenRouter.** A hosted model marketplace and routing service that provides a single OpenAI-compatible API for accessing hundreds of frontier and open models from OpenAI, Anthropic, Google, Meta, Mistral, and many others, with a unified billing relationship ([OpenRouter documentation](https://openrouter.ai/docs)). Developers use it to experiment across models, hedge against provider outages, and avoid signing individual contracts with each model vendor.

**Portkey.** A commercial AI gateway and control plane for production LLM applications that adds observability, reliability, governance, and prompt management in front of model providers ([Portkey documentation](https://portkey.ai/docs)). It provides unified routing across more than 200 models, semantic caching, automatic retries and fallbacks, load balancing, virtual keys, budget controls, guardrails, and tracing.

**Helicone.** An open-source LLM observability and gateway platform that captures requests, responses, costs, latency, and traces for production AI applications through either a one-line proxy or asynchronous logging ([Helicone documentation](https://docs.helicone.ai/)). It provides dashboards, prompt management, evaluation, caching, rate limiting, and user-level analytics across providers.

### Observability and Evaluation

**LangSmith.** The commercial observability, evaluation, and deployment platform from LangChain for AI agents and LLM applications ([LangChain](https://docs.langchain.com/langsmith/home)). It captures traces of every model call, tool invocation, and agent step, supports offline and production evaluations with human and LLM-as-judge scoring, and manages prompts with version control.

**Arize Phoenix.** An open-source observability and evaluation library for LLM applications and agents, developed by Arize AI (Arize, ["Phoenix documentation"](https://arize.com/docs/phoenix)). It provides OpenTelemetry-based tracing, evaluation harnesses, prompt management, and a self-hosted UI for inspecting traces and diagnosing quality regressions.

**Weights & Biases Weave.** The LLM-focused tracing and evaluation product from Weights & Biases (W&B, ["Weave"](https://docs.wandb.ai/weave)). It captures structured traces of LLM and agent calls, supports systematic evaluations with custom scorers, and integrates with the broader W&B platform for experiment management.

**Braintrust.** A commercial evaluation and observability platform purpose-built for shipping reliable LLM applications, with a focus on offline evaluations, datasets, and continuous improvement ([Braintrust documentation](https://www.braintrust.dev/docs)).

### Inference Serving and Runtime

**vLLM.** An open-source, high-throughput inference and serving engine for LLMs, originally developed at UC Berkeley, that introduced the PagedAttention algorithm for efficient GPU memory management ([vLLM documentation](https://docs.vllm.ai/en/latest/)). It supports continuous batching, tensor and pipeline parallelism, quantization, speculative decoding, and an OpenAI-compatible API, and has become a de facto standard runtime for self-hosting open-weight models.

**TensorRT-LLM.** NVIDIA's open-source library that compiles and optimizes LLMs for low-latency, high-throughput inference on NVIDIA GPUs using kernel fusion, FP8 and INT4 quantization, in-flight batching, and tensor parallelism (GitHub, [NVIDIA/TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM)). It is the highest-performance path for serving LLMs on NVIDIA hardware.

**Ollama.** An open-source tool for running open-weight language models locally on macOS, Linux, and Windows with a single command-line interface and an OpenAI-compatible local API ([Ollama.com](https://ollama.com/)). It packages models such as Llama, Mistral, Gemma, Qwen, and Phi as pull-able artifacts with defaults for quantization and GPU acceleration.

**Hugging Face Text Generation Inference (TGI).** Hugging Face's open-source, production-grade serving runtime for LLMs (Hugging Face, ["Text Generation Inference"](https://huggingface.co/docs/text-generation-inference/index)). It supports continuous batching, tensor parallelism, quantization, streaming, and structured output, and powers the Hugging Face Inference Endpoints product.

**NVIDIA Triton Inference Server.** NVIDIA's open-source, general-purpose inference server for deploying ML and deep learning models from any major framework, including TensorRT, TensorRT-LLM, PyTorch, TensorFlow, ONNX, and Python backends (NVIDIA Developer, ["Triton Inference Server"](https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/index.html)). It is the standard serving layer underneath many NVIDIA-based inference stacks.

### Developer Platforms and Model Hosts

**Hugging Face.** The central community platform and company for open machine learning, best known for the Hugging Face Hub, which hosts more than a million open models, hundreds of thousands of datasets, and interactive Spaces demos ([Hugging Face Hub documentation](https://huggingface.co/docs/hub/index)). It maintains foundational open-source libraries such as Transformers, Diffusers, Datasets, Accelerate, and TGI.

> **Mix-up: Open source vs. open weights vs. open model.** Llama, DeepSeek, Qwen, and Mistral are routinely called "open source," but the Open Source Initiative's 2024 Open Source AI Definition (OSAID 1.0) is explicit that this label requires releasing the training code, sufficient information about the training data to enable a substantially equivalent reproduction, and the weights, all under terms allowing use, study, modification, and redistribution. By that standard, Meta's Llama is open-weights rather than open-source: the weights are downloadable under the Llama Community License (which imposes a 700-million-MAU threshold), and Meta has documented training token counts, data mix proportions, and filtering methods for Llama 3 and later in model cards and accompanying papers, but the underlying training data and full training pipeline have not been released. Allen Institute for AI's OLMo and Pythia come closer to the OSI bar by also releasing training data and code. The distinction governs reproducibility, audit, EU AI Act exemptions, and the practical question of whether you can defend a claim of independent verification.

**Replicate.** A commercial cloud platform for running open-source and custom ML models through a simple HTTP API, with pay-per-second GPU pricing and no infrastructure to manage ([Replicate documentation](https://replicate.com/docs)). It hosts thousands of community-contributed models and lets developers package their own models as containers using its open-source Cog tool.

**Together AI.** A commercial inference, fine-tuning, and training platform that provides OpenAI-compatible APIs for hundreds of open-weight models including Llama, DeepSeek, Qwen, and Mistral ([Together AI documentation](https://docs.together.ai/intro)). It positions itself as a cost-efficient alternative to closed-model APIs for teams standardizing on open models.

**Fireworks AI.** A commercial inference platform focused on low-latency, high-throughput serving of open-weight and fine-tuned models behind an OpenAI-compatible API ([Fireworks AI documentation](https://docs.fireworks.ai/)). It offers serverless inference, on-demand and dedicated deployments, fine-tuning, and function calling.

**Groq.** A hardware and cloud inference company that designs the Language Processing Unit, a custom deterministic accelerator optimized for sequential token generation, and operates GroqCloud, which serves popular open-weight models at very high tokens-per-second (Groq, ["About Us"](https://groq.com/)). Groq is known for very low inference latency on models such as Llama, Qwen, and DeepSeek. It is unrelated to xAI's Grok chatbot despite the similar name.

## A Note on Sources

Citations point to authoritative or widely-cited industry references: model providers and labs (Anthropic, NVIDIA, IBM, Google Cloud, AWS, Microsoft, OpenAI), academic papers (arXiv preprints), reference encyclopedias (Wikipedia), regulatory and standards bodies (NIST, OWASP, Open Source Initiative), and recognized technical publications (Hugging Face blog, NVIDIA Developer Blog, IBM Think, AWS What-Is series). For frontier or contested topics (test-time compute, neoclouds, MCP, emergent abilities, open-source AI definition), multiple sources are cited to triangulate.
