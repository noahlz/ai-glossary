# GenAI and LLM Terminology Reference

A working glossary of foundational and tangential terms that comprise common knowledge for an AI professional. Definitions are paraphrased and cited to primary sources or industry references.

Inline callouts in this format flag common mix-ups and misuses heard in enterprise conversations:

> **Mix-up:** Brief statement of what people commonly say or believe, and what they actually mean.

## Core Concepts

### Foundation Model
<!-- index: Foundation Model | General-purpose model trained on broad data – not all are LLMs -->

A foundation model is a machine learning or deep learning model trained on large datasets so it can be applied across a wide range of use cases, with LLMs being one example. The term reflects a shift from specialized tools to adaptable, general-purpose models. All LLMs are foundation models, but not all foundation models are LLMs. Foundation models can be unimodal (handling text only, for example) or multimodal, combining text with images, audio, or video. Building them is resource-intensive, with the most advanced costing hundreds of millions of dollars in data acquisition and compute.

**Sources:**
- ["Foundation model"](https://en.wikipedia.org/wiki/Foundation_model) (Wikipedia)
- ["What are foundation models?"](https://cloud.google.com/discover/what-are-foundation-models) (Google Cloud)
- ["Foundation model: Training data deep dive"](https://toloka.ai/blog/the-power-of-foundation-models/) (Toloka)

> **Mix-up: Generative AI vs. AI vs. ML vs. Deep Learning** "Our AI strategy" almost always means "our generative AI strategy," which erases decades of unrelated capability. The accurate hierarchy is nested: AI is the broadest field, machine learning is the subset that learns from data, deep learning is the subset of ML that uses multilayer neural networks, and generative AI is the subset of deep learning whose models produce novel content. Collapsing the hierarchy causes organizations to stop investing in traditional ML for forecasting, fraud detection, and recommendation, where most measurable ROI still lives.
>
> **Sources:**
> - ["What's the difference between AI, ML, and Deep Learning?"](https://blogs.nvidia.com/blog/whats-difference-artificial-intelligence-machine-learning-deep-learning-ai/) (NVIDIA)

### Large Language Model (LLM)
<!-- index: Large Language Model (LLM) | Decoder-only transformer foundation model trained on large text corpora to predict next tokens -->

A subset of foundation models trained on large-scale text corpora and optimized for token prediction. Most LLMs use a decoder-only transformer architecture optimized for generative tasks. Examples include GPT-4, Claude, LLaMA, and Mistral, which are trained on terabytes of text and predict the next token in a sequence.

**Sources:**
- ["Foundation Model vs LLM"](https://labelyourdata.com/articles/foundation-model-vs-llm) (Label Your Data)

> **Mix-up: AI vs. AGI vs. LLM vs. ChatGPT vs. GPT** These five terms sit at different levels of abstraction but collapse into one word in most boardroom conversations. AI is the field, AGI is a hypothetical human-level general system, an LLM is one class of deep-learning model, GPT is OpenAI's proprietary Generative Pre-trained Transformer family, and ChatGPT is the consumer product wrapping a GPT model in a UI, system prompt, memory, and moderation stack. TechTarget's analogy: GPT is the engine, ChatGPT is the car, OpenAI is the manufacturer, AGI is a destination none of them has reached.
>
> **Sources:**
> - ["ChatGPT vs. GPT"](https://www.techtarget.com/searchenterpriseai/feature/ChatGPT-vs-GPT-How-are-they-different) (TechTarget)

> **Mix-up: "GPT" as a generic term** "GPT" has drifted into shorthand for any LLM, the way "Kleenex" became generic for tissue. Strictly, GPT refers only to OpenAI's model family. Claude, Gemini, Llama, Mistral, and DeepSeek are not GPTs. The slippage creates contractual ambiguity, since "no GPT in our pipeline" might mean "no OpenAI" to one party and "no large language model at all" to a lawyer reading the same clause.

### Transformer
<!-- index: Transformer | Neural architecture using self-attention instead of recurrence – underpins nearly all current AI systems -->

A neural network architecture introduced by Vaswani et al. in the 2017 paper "Attention Is All You Need," which replaces recurrence and convolution with attention mechanisms. The transformer relies on self-attention to compute representations of its input and output without using sequence-aligned RNNs or convolution. This enabled parallelization and scalability across long sequences, and as of 2026, transformers underpin nearly all current AI systems including GPT, Claude, and vision transformers.

**Sources:**
- ["Transformer Architecture"](https://calmops.com/algorithms/transformer-attention-mechanisms/) (CalmOps)
- ["The Transformer Attention Mechanism"](https://machinelearningmastery.com/the-transformer-attention-mechanism/) (MachineLearningMastery)

### Attention Mechanism
<!-- index: Attention Mechanism | Computes a weighted combination of all inputs at each position, weighting relevant tokens higher -->

A component of transformer models that computes a weighted combination of all inputs at each position, so the model assigns higher weights to more relevant tokens and lower weights to less relevant ones rather than treating all positions identically. Instead of processing tokens step by step, attention lets a token "look" at every other token directly and in parallel, weighting which words matter most in the current context.

**Sources:**
- ["The Attention Mechanism and Transformer Architecture Explained"](https://www.colabcodes.com/post/attention-mechanism-and-transformer-architecture) (Colabcodes)
- ["The Illustrated Transformer"](https://jalammar.github.io/illustrated-transformer/) (Jay Alammar)

### Self-Attention
<!-- index: Self-Attention | Attention within a sequence – computes importance weights between all token pairs -->

A specific form of attention where the representation of a sequence is computed by relating different words in the same sequence to one another. Self-attention computes vectors of weights, where each weight represents how important one token is to another in determining the meaning of the input.

**Sources:**
- ["The Transformer Attention Mechanism"](https://machinelearningmastery.com/the-transformer-attention-mechanism/) (MachineLearningMastery)
- ["Understanding LLM Context Windows"](https://medium.com/@tahirbalarabe2/understanding-llm-context-windows-tokens-attention-and-challenges-c98e140f174d) (Medium, Tahir)

### Token
<!-- index: Token | Unit of text an LLM processes – word, subword, char, or punctuation; roughly 4 chars or ¾ of a word -->

The unit of text that an LLM processes, which can be a whole word, a subword, a character, or a punctuation mark depending on how the tokenizer breaks down the text. The set of unique tokens an LLM is trained on is known as its vocabulary. As a rough approximation, one token represents about four characters or three-quarters of a word, though this varies by language and tokenizer.

**Sources:**
- ["Understanding Tokens & Context Windows"](https://blog.mlq.ai/tokens-context-window-llms/) (MLQ.ai)
- ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens) (Microsoft Learn)
- ["LLM context windows"](https://redis.io/blog/llm-context-windows/) (Redis)

> **Mix-up: Tokens vs. words** Vendors price and rate-limit in tokens, and users routinely assume a token is a word. Modern LLMs use subword tokenization, so a token can be a whole common word, a fragment of an uncommon word, a single character, a punctuation mark, or whitespace. The rule of thumb of 0.75 words per token holds for English but breaks down badly for code, rare names, and non-English text, where the same content can cost two to three times as much in tokens as the English equivalent.
>
> **Sources:**
> - ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens) (Microsoft Learn)

### Tokenization
<!-- index: Tokenization | Splits text into tokens via subword methods (BPE, WordPiece, SentencePiece) for neural processing -->

The process of breaking text into tokens, converting human-readable text into numerical representations that neural networks can process. Modern LLMs typically use subword tokenization methods like Byte Pair Encoding (BPE), WordPiece, or SentencePiece to handle diverse vocabulary.

**Sources:**
- ["Context Window and Token Complete Guide"](https://qubittool.com/blog/context-window-token-complete-guide) (QubitTool)
- ["Tokens and Context Windows in LLMs"](https://www.geeksforgeeks.org/artificial-intelligence/tokens-and-context-windows-in-llms/) (GeeksforGeeks)

### Context Window
<!-- index: Context Window | Max tokens a model considers at once – prone to lost-in-the-middle bias -->

The maximum amount of text in tokens that a model can consider at one time when generating output, often described as the model's "working memory." Everything sent in a prompt, retrieved documents, conversation history, and the response itself must fit within this limit. Larger context windows generally translate to increased accuracy, fewer hallucinations, and more coherent responses, though models exhibit a U-shaped position bias known as the "lost-in-the-middle" effect, where information placed in the middle of a long context is recalled less reliably than information placed at the beginning or end.

**Sources:**
- ["Context window"](https://en.wikipedia.org/wiki/Context_window) (Wikipedia)
- ["LLM context windows"](https://redis.io/blog/llm-context-windows/) (Redis)
- ["Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/abs/2307.03172) (Liu et al., 2023)

> **Mix-up: Parameters vs. tokens vs. context window** All three are big numbers attached to LLMs, and they get reported interchangeably in press releases. Parameters are the learned weights fixed after training. Tokens are discrete units of text flowing through the model at inference. The context window is the maximum number of tokens (input plus output) the model can consider in a single request. A 7-billion-parameter model can have a 1-million-token context window, and a 400-billion-parameter model can have a 32K context window. The numbers are not comparable, and confusing them produces nonsense procurement criteria like "we need a bigger model" when the actual constraint is context length.

### Parameters
<!-- index: Parameters | Learned numerical values defining model behavior – modern models have hundreds of billions to trillions -->

The numerical values learned during training that define an LLM's behavior. At the end of training, the model's parameters appear as billions or trillions of numbers, but assembled correctly, an LLM trained to predict the next word of internet text can write stories, solve math problems, and generate code. Modern frontier models can have hundreds of billions to trillions of parameters.

**Sources:**
- ["Emergent Abilities in Large Language Models"](https://cset.georgetown.edu/article/emergent-abilities-in-large-language-models-an-explainer/) (CSET)

### Pre-training
<!-- index: Pre-training | Initial self-supervised training on large data to build general capability -->

The initial training phase where a foundation model processes large volumes of data to learn the structure and patterns that connect meaning across domains. Most foundation models use transformer architectures and self-supervised learning techniques during pre-training, which helps them identify patterns and relationships without requiring labeled data. Pre-training gives general capability, while fine-tuning shapes behavior for a specific domain.

**Sources:**
- ["What Is a Foundation Model?"](https://www.microsoft.com/en-us/software-development-companies/resources/articles/foundation-model) (Microsoft)
- ["Foundation model: Training data deep dive"](https://toloka.ai/blog/the-power-of-foundation-models/) (Toloka)

### Fine-tuning
<!-- index: Fine-tuning | Further training on a smaller domain-specific dataset to adapt a pre-trained model -->

The process of further training a pre-trained model on a smaller, domain-specific dataset to adapt it to specific tasks while benefiting from its general capabilities. Supervised fine-tuning trains the model on labeled examples, transfer learning freezes early layers and updates only later ones, and continuous pre-training extends the model's general training using domain-specific data.

**Sources:**
- ["What Are Foundation Models in AI?"](https://www.datacamp.com/blog/introduction-to-foundation-models) (DataCamp)

> **Mix-up: "I trained the AI."** A common error in enterprise conversations is the claim "I trained Claude to do X" when what actually happened was a chat session. Training updates model weights through gradient descent, and fine-tuning is a smaller, targeted continuation of that same process. Both produce new parameters. Prompting and in-context learning, by contrast, leave weights untouched. The model conditions its predictions on whatever sits in the current context window, and the moment that context is gone, the conditioning is gone with it. Executives who believe their team "trained" a frontier model often also believe the resulting behavior is a durable corporate asset, when it is a prompt that disappears when the session ends or that any other user could replicate.
>
> **Sources:**
> - ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning) (IBM)

> **Mix-up: Fine-tuning vs. RAG vs. prompt engineering** These three are often treated as competing answers to the same question, when they are complementary techniques addressing different problems. Prompt engineering shapes the input without touching the model or its data store, and is the fastest and cheapest lever. RAG inserts task-relevant documents into the prompt at inference time, addressing knowledge that is too current, too proprietary, or too voluminous for the weights. Fine-tuning updates the weights themselves on a curated dataset, which is the right tool for locking in a style or format that prompting cannot reliably enforce. A common executive mistake is demanding fine-tuning when the actual problem is a missing knowledge base (which calls for RAG) or an underspecified instruction (which calls for better prompting).
>
> **Sources:**
> - ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning) (IBM)
> - ["Understanding tokens"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens) (Microsoft Learn)

### Embeddings
<!-- index: Embeddings | Vectors encoding semantic meaning – similar content clusters nearby in vector space -->

Numerical representations of data, such as text, images, or audio, in which semantic meaning is encoded as vectors. An embedding is a list of floating-point numbers that captures semantic meaning, so that two pieces of text with similar meaning produce vectors close together in vector space. In an embedding space, "king" and "queen" sit near each other because of their semantic relationship. Modern contextual embeddings produced by transformer encoders descend from earlier static word embeddings such as Word2Vec (Mikolov et al., 2013) and GloVe (Pennington et al., 2014), which assigned a single vector per word type. The shift to contextual embeddings was driven by ELMo and BERT, where the vector for a token depends on the surrounding sentence.

**Sources:**
- ["Vector Embeddings"](https://keymakr.com/blog/vector-embeddings-explained-semantic-search-llm-integration-guide/) (Keymakr)
- ["Vector Databases and Embeddings"](https://medium.com/data-science-collective/vector-databases-and-embeddings-the-foundation-of-semantic-search-d7db677af9ae) (Medium)
- ["Efficient Estimation of Word Representations in Vector Space"](https://arxiv.org/abs/1301.3781) (Mikolov et al., 2013 – Word2Vec)
- ["GloVe: Global Vectors for Word Representation"](https://nlp.stanford.edu/projects/glove/) (Pennington, Socher & Manning, 2014)

> **Mix-up: Embedding vs. encoding vs. vector** A vector is the generic mathematical object, an ordered list of numbers. An encoding is any deterministic mapping from data into a structured representation, including simple schemes like one-hot or ASCII. An embedding is a specific kind of learned vector representation, typically dense and low-dimensional, where geometric proximity reflects semantic similarity. All embeddings are vectors and a form of encoding, but not all vectors or encodings are embeddings. The distinction matters when an architecture document says "we will encode the documents" (ambiguous) versus "we will embed the documents into a vector store" (a specific semantic retrieval design).
>
> **Sources:**
> - ["Embeddings"](https://developers.google.com/machine-learning/crash-course/embeddings) (Google ML Crash Course)

### Vector Database
<!-- index: Vector Database | Storage optimized for high-dimensional vectors with similarity search (cosine, Euclidean) – central to RAG -->

A data storage system designed to handle embeddings, optimized for storage, indexing, and retrieval of high-dimensional vectors. Unlike relational databases, vector databases support similarity searches using metrics like cosine similarity or Euclidean distance, and they are central to RAG architectures and semantic search.

**Sources:**
- ["Embeddings, Vector Databases, and Semantic Search"](https://dev.to/imsushant12/embeddings-vector-databases-and-semantic-search-a-comprehensive-guide-2j01) (DEV Community)
- ["Vector Embeddings"](https://keymakr.com/blog/vector-embeddings-explained-semantic-search-llm-integration-guide/) (Keymakr)

### Semantic Search
<!-- index: Semantic Search | Matches by intent and meaning via embeddings – finds paraphrases without exact keyword overlap -->

A search technique that uses the intent and contextual meaning behind a query rather than exact keyword matches. Both the query and the documents are converted into embeddings using the same model, and similarity is calculated between vectors so that "can't log in" matches an "Authentication Troubleshooting Guide" even when no words overlap.

**Sources:**
- ["Understanding Semantic Search"](https://dev.to/derrickryangiggs/understanding-semantic-search-vector-embeddings-and-similarity-search-2ahp) (DEV Community)
- ["Semantic Search"](https://www.sbert.net/examples/applications/semantic-search/README.html) (Sentence Transformers)
- ["Vector Databases and Embeddings"](https://medium.com/data-science-collective/vector-databases-and-embeddings-the-foundation-of-semantic-search-d7db677af9ae) (Medium)

### BM25
<!-- index: BM25 | Lexical ranking by term frequency and inverse document frequency – strong on rare terms and acronyms -->

A classical lexical retrieval algorithm (Best Matching 25, developed by Robertson, Walker, Spärck Jones, and colleagues in the Okapi system, 1994) that scores documents by term frequency and inverse document frequency with length normalization. BM25 remains the keyword half of modern hybrid search pipelines because it handles rare terms, exact identifiers (product SKUs, error codes, names), and out-of-distribution vocabulary that dense embeddings miss.

**Sources:**
- ["Okapi BM25"](https://en.wikipedia.org/wiki/Okapi_BM25) (Wikipedia)
- ["The BM25 Algorithm and its Variables"](https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm-and-its-variables) (Elastic)

### Chunking
<!-- index: Chunking | Splitting documents into passages for embedding and retrieval -->

The preprocessing step in a RAG pipeline that splits source documents into smaller passages suitable for embedding and retrieval. Chunk size and overlap are the primary tuning knobs: chunks too small lose surrounding context, chunks too large dilute embedding precision and waste context-window tokens. Production systems typically use semantic or structure-aware splits that respect headers, tables, and code blocks with roughly 10–25% overlap, and may attach parent-document IDs so a small retrieved chunk can be expanded back to its surrounding section at generation time.

**Sources:**
- ["Chunking Strategies for LLM Applications"](https://www.pinecone.io/learn/chunking-strategies/) (Pinecone)
- ["Building Production RAG: Architecture, Chunking, Evaluation & Monitoring"](https://blog.premai.io/building-production-rag-architecture-chunking-evaluation-monitoring-2026-guide/) (Prem AI)

### Hybrid Search
<!-- index: Hybrid Search | Fuses BM25 and dense vector rankings – captures both exact terms and paraphrases -->

A retrieval pattern that combines lexical search (typically BM25) and dense vector search, then fuses the two ranked lists, most often via Reciprocal Rank Fusion. Hybrid search outperforms either method alone because dense retrieval captures paraphrases and intent while lexical retrieval anchors exact terms, identifiers, and acronyms. It is the de facto default for production RAG and is supported natively by every major vector database.

**Sources:**
- ["Hybrid Search Explained"](https://weaviate.io/blog/hybrid-search-explained) (Weaviate)
- ["Hybrid query scoring with Reciprocal Rank Fusion"](https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking) (Microsoft Learn)

### Reranking
<!-- index: Reranking | Cross-encoder second-pass rescoring of top-N candidates – highest-ROI RAG add, 10–30% precision gain -->

A second-pass scoring step that re-orders a small candidate set returned by initial retrieval using a more expensive model, typically a cross-encoder that scores each (query, document) pair jointly rather than relying on pre-computed embeddings. Reranking is widely cited as the single highest-ROI addition to a baseline RAG pipeline, often improving precision by 10–30% at a cost of roughly 50–100 ms per query. It is run on a small top-N (e.g., 50–100) candidate set because applying a cross-encoder to the full index is prohibitively expensive.

**Sources:**
- ["Rerank"](https://docs.cohere.com/docs/rerank-overview) (Cohere)
- ["Advanced RAG Techniques for High-Performance LLM Applications"](https://neo4j.com/blog/genai/advanced-rag-techniques/) (Neo4j)

## Learning Paradigms

### Reinforcement Learning (RL)
<!-- index: Reinforcement Learning (RL) | Agent learns by interacting with an environment and updating policy on reward signal – powers RLHF -->

A learning paradigm in which an agent interacts with an environment, takes actions according to a policy, and updates that policy based on a scalar reward signal. The formalism (agent, environment, state, action, reward, policy, value function) was codified by Sutton and Barto and predates modern LLMs by decades. RL drove DeepMind's Atari-playing DQN in 2013 and AlphaGo's defeat of Lee Sedol in 2016, both before the generative-AI era. RLHF and RLAIF (defined later) are LLM-era applications of the same machinery, and recent reasoning models such as OpenAI's o1 and DeepSeek-R1 use RL with verifiable rewards – math and code problems where correctness can be checked automatically – to train chain-of-thought behavior without human preference labels.

**Sources:**
- ["Reinforcement Learning: An Introduction (2nd ed.)"](http://incompleteideas.net/book/the-book-2nd.html) (Sutton & Barto)
- ["What is reinforcement learning?"](https://www.ibm.com/think/topics/reinforcement-learning) (IBM Think)
- ["AlphaGo"](https://deepmind.google/research/projects/alphago/) (Google DeepMind)
- ["DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning"](https://arxiv.org/abs/2501.12948) (arXiv)

### Supervised Learning
<!-- index: Supervised Learning | Train on labeled input-output pairs for classification or regression – label cost is the bottleneck -->

A learning paradigm in which a model is trained on labeled input-output pairs and learns to predict the output for new inputs. The two canonical task types are classification (discrete labels, such as spam vs. not-spam) and regression (continuous values, such as house price). Most pre-LLM industrial machine learning – credit scoring, fraud detection, churn prediction, ad click-through prediction, recommendation ranking – is supervised, and most of that work continues unchanged in production today. The label is the expensive ingredient, which is why later paradigms in this section spend so much effort avoiding the need for one.

**Sources:**
- ["What is supervised learning?"](https://www.ibm.com/think/topics/supervised-learning) (IBM Think)
- ["Supervised learning"](https://en.wikipedia.org/wiki/Supervised_learning) (Wikipedia)

### Unsupervised Learning
<!-- index: Unsupervised Learning | Finds structure in unlabeled data via clustering, dimensionality reduction, or density estimation -->

A learning paradigm that works on unlabeled data and tries to uncover structure rather than predict a target. The main task families are clustering (grouping similar items, with k-means as the textbook algorithm), dimensionality reduction (compressing many features into a few, with PCA as the textbook algorithm), and density estimation. Unsupervised methods are common in exploratory data analysis, customer segmentation, and anomaly detection, where no ground-truth label exists or where labeling every example would be impractical.

**Sources:**
- ["What is unsupervised learning?"](https://www.ibm.com/think/topics/unsupervised-learning) (IBM Think)
- ["Unsupervised learning"](https://en.wikipedia.org/wiki/Unsupervised_learning) (Wikipedia)

### Self-Supervised Learning
<!-- index: Self-Supervised Learning | Derives supervision from the input itself – next-token prediction turns unlabeled text into labels -->

A learning paradigm in which the supervision signal is generated from the input data itself rather than from external human labels. Next-token prediction in LLMs is the canonical example – the "label" for any position in a text is the next token already present in the corpus, so any pile of text becomes a labeled dataset for free. BERT-style masked language modeling (predict the hidden word) and CLIP-style image-text contrastive learning (match each image to its caption) are other variants. Yann LeCun has argued that self-supervised learning is the "dark matter of intelligence" because most of what humans and animals learn arrives without explicit labels, and that the scale of unlabeled data is what makes foundation-model pre-training possible.

**Sources:**
- ["Self-supervised learning: The dark matter of intelligence"](https://ai.meta.com/blog/self-supervised-learning-the-dark-matter-of-intelligence/) (Meta AI)
- ["What is self-supervised learning?"](https://www.ibm.com/think/topics/self-supervised-learning) (IBM Think)

### Semi-Supervised Learning
<!-- index: Semi-Supervised Learning | Combines a small labeled set with a large unlabeled set via pseudo-labeling or consistency regularization -->

A learning paradigm that combines a small labeled dataset with a much larger unlabeled one, using the unlabeled data to improve a model that the labels alone could not adequately train. Common techniques include pseudo-labeling (train on the labeled set, then label the unlabeled set with the model's own predictions and retrain) and consistency regularization (require the model to give the same answer on different augmentations of the same input). Semi-supervised methods help when labels are expensive (medical imaging, legal review) but raw data is abundant.

**Sources:**
- ["What is semi-supervised learning?"](https://www.ibm.com/think/topics/semi-supervised-learning) (IBM Think)
- ["Semi-supervised learning"](https://en.wikipedia.org/wiki/Semi-supervised_learning) (Wikipedia)

### Transfer Learning
<!-- index: Transfer Learning | Reuses a model trained on one task as the starting point for another – pre-training plus fine-tuning is canonical -->

The principle of reusing a model trained on one task or domain as the starting point for another, on the assumption that the representations learned upstream carry useful information downstream. Pre-training followed by fine-tuning is the canonical modern instance, but transfer learning predates LLMs by years – the standard computer-vision recipe of the mid-2010s was to take a CNN pre-trained on ImageNet and fine-tune it for medical imaging, satellite imagery, or industrial inspection. Transfer learning is a strategy, not a specific algorithm, and any technique that propagates knowledge from one model to another (feature extraction, fine-tuning, LoRA, knowledge distillation) qualifies.

**Sources:**
- ["What is transfer learning?"](https://www.ibm.com/think/topics/transfer-learning) (IBM Think)
- ["Transfer learning"](https://en.wikipedia.org/wiki/Transfer_learning) (Wikipedia)

### Federated Learning
<!-- index: Federated Learning | Clients train locally and send only gradients to a central server, never exposing raw data -->

A distributed training paradigm in which many clients (phones, hospitals, banks) collaboratively train a shared model while their raw data never leaves the device or organization. Each client trains locally on its own data, sends only model updates (gradients or weights) to a central server, and the server aggregates those updates into a new global model. The approach was formalized by McMahan et al. in 2017 with the FedAvg algorithm, and Google has deployed it in production for Gboard next-word prediction. Federated learning fits regulated domains (healthcare, finance) where the data is too sensitive to centralize, though it does not by itself guarantee privacy – update messages can still leak information without additional defenses such as differential privacy or secure aggregation.

**Sources:**
- ["Federated Learning: Collaborative Machine Learning without Centralized Training Data"](https://research.google/blog/federated-learning-collaborative-machine-learning-without-centralized-training-data/) (Google Research)
- ["Communication-Efficient Learning of Deep Networks from Decentralized Data"](https://arxiv.org/abs/1602.05629) (McMahan et al., arXiv)
- ["What is federated learning?"](https://www.ibm.com/think/topics/federated-learning) (IBM Think)

> **Mix-up: Supervised vs. unsupervised vs. self-supervised** Self-supervised learning is a form of unsupervised learning, since no human annotator writes a label, and older textbooks lump them together. The field now treats self-supervised as a distinct third category because the training signal is predictive – the model is asked to predict a held-out part of the input from the rest – rather than merely structure-revealing in the way clustering or PCA are. Conflating the three obscures why LLM pre-training works: the model is not "finding hidden structure" in text, it is solving billions of self-generated supervised prediction problems whose answers happen to be free.
>
> **Sources:**
> - ["Self-supervised learning: The dark matter of intelligence"](https://ai.meta.com/blog/self-supervised-learning-the-dark-matter-of-intelligence/) (Meta AI)
> - ["What is self-supervised learning?"](https://www.ibm.com/think/topics/self-supervised-learning) (IBM Think)

> **Mix-up: Transfer learning vs. fine-tuning vs. pre-training** These three overlap but are not synonyms, and using them interchangeably hides important engineering decisions. Transfer learning is the general principle of reusing a model across tasks. Pre-training is the upstream phase that produces the reusable model, typically on a large generic corpus with self-supervised objectives. Fine-tuning is one downstream adaptation step, and even "fine-tuning" hides a family of options: full-parameter SFT, LoRA and other parameter-efficient methods, frozen-feature extraction, and continued pre-training on in-domain data. "We used transfer learning" by itself tells you nothing about which of those choices was made, how much compute it took, or what the resulting model can be expected to do.
>
> **Sources:**
> - ["What is transfer learning?"](https://www.ibm.com/think/topics/transfer-learning) (IBM Think)
> - ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning) (IBM Think)

## Neural Network Fundamentals

### Neural Network
<!-- index: Neural Network | Layers of units computing weighted sums + non-linear activations, with weights learned by gradient descent -->

A neural network is a model composed of layers of simple units, each computing a weighted sum of its inputs followed by a non-linear activation. The weights are the learnable parameters, fit by gradient descent against a loss function. The simplest case is the multilayer perceptron (MLP) – an input layer, one or more fully connected hidden layers, and an output layer. Despite the brain metaphor in the name, modern neural networks are better understood as parameterized differentiable functions than as biological models. The transformer is one neural network architecture, not a separate category.

**Sources:**
- ["Neural network (machine learning)"](https://en.wikipedia.org/wiki/Neural_network_(machine_learning)) (Wikipedia)
- ["What is a neural network?"](https://www.ibm.com/think/topics/neural-networks) (IBM Think)

### Deep Learning
<!-- index: Deep Learning | Neural networks with many hidden layers learning feature hierarchies – inflection point: AlexNet (2012) -->

Deep learning is the subset of machine learning that uses neural networks with many hidden layers, allowing the model to learn a hierarchy of features – edges to textures to object parts in vision, characters to words to phrases in language – rather than relying on hand-engineered inputs. The practical inflection point was AlexNet's 2012 ImageNet result (Krizhevsky, Sutskever & Hinton), which showed that GPU-trained deep convolutional networks could beat the best classical computer-vision pipelines by a wide margin. See the AI ⊃ ML ⊃ DL ⊃ generative AI hierarchy in the Foundation Model mix-up for how deep learning sits inside the broader stack.

**Sources:**
- ["Deep learning"](https://en.wikipedia.org/wiki/Deep_learning) (Wikipedia)
- ["ImageNet Classification with Deep Convolutional Neural Networks"](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) (NeurIPS 2012, Krizhevsky et al.)
- ["What is deep learning?"](https://www.ibm.com/think/topics/deep-learning) (IBM Think)

### Backpropagation
<!-- index: Backpropagation | Computes gradients via chain rule from output to input – makes deep learning tractable -->

Backpropagation is the algorithm that computes the gradient of the loss with respect to every weight in a neural network by applying the chain rule layer by layer from output back to input. It makes gradient-based training of deep networks tractable – without it, you would have to estimate gradients numerically, which is prohibitively expensive at scale. The canonical reference is Rumelhart, Hinton & Williams' 1986 Nature paper "Learning representations by back-propagating errors." Modern deep learning frameworks – PyTorch, JAX, TensorFlow – implement backpropagation as automatic differentiation over a computation graph.

**Sources:**
- ["Learning representations by back-propagating errors"](https://www.nature.com/articles/323533a0) (Nature, Rumelhart, Hinton & Williams 1986)
- ["Backpropagation"](https://en.wikipedia.org/wiki/Backpropagation) (Wikipedia)

### Gradient Descent (SGD / Mini-batch SGD)
<!-- index: Gradient Descent (SGD / Mini-batch SGD) | Updates weights by stepping in the negative gradient direction; mini-batch uses a small subset per step -->

Gradient descent is the optimization procedure that updates weights by stepping in the direction of the negative gradient of the loss, scaled by a learning rate. Vanilla gradient descent computes the gradient over the entire training set per step, which is accurate but slow. Stochastic gradient descent (SGD) uses a single example per step, which is noisy but cheap. Mini-batch SGD – computing the gradient over a small batch, typically 32 to several million tokens for LLM training – is the practical default and the one almost everyone means when they say "SGD." Larger batches give smoother gradients and better hardware utilization but can hurt generalization if pushed too far.

**Sources:**
- ["An overview of gradient descent optimization algorithms"](https://arxiv.org/abs/1609.04747) (arXiv, Sebastian Ruder)
- ["Stochastic gradient descent"](https://en.wikipedia.org/wiki/Stochastic_gradient_descent) (Wikipedia)

### Optimizer (Adam, AdamW)
<!-- index: Optimizer (Adam, AdamW) | Adam adds momentum and per-parameter scaling; AdamW is the standard variant for LLMs -->

An optimizer is the rule that turns gradients into weight updates. Beyond plain SGD, the dominant family is adaptive optimizers, which maintain per-parameter statistics – running averages of the gradient and its squared magnitude – to give each parameter its own effective learning rate. Adam (Kingma & Ba, 2014) combines momentum with this per-parameter scaling and became the default for deep learning broadly. AdamW (Loshchilov & Hutter, 2017) fixes an issue in how Adam handles weight decay, decoupling it from the gradient update. AdamW is the standard optimizer for training transformers and LLMs.

**Sources:**
- ["Adam: A Method for Stochastic Optimization"](https://arxiv.org/abs/1412.6980) (arXiv, Kingma & Ba 2014)
- ["Decoupled Weight Decay Regularization"](https://arxiv.org/abs/1711.05101) (arXiv, Loshchilov & Hutter 2017)

### Loss Function
<!-- index: Loss Function | Scalar objective the optimizer minimizes – cross-entropy is standard for LMs and classification -->

The loss function is the scalar objective the optimizer minimizes – a single number summarizing how wrong the model's predictions are on the current batch. The choice of loss encodes what "good" means for the task. Cross-entropy loss is used for classification and for next-token prediction in language models, where every training step is a classification over the vocabulary. Mean squared error (MSE) is the default for regression. Specialized losses such as contrastive loss (for representation learning) and KL divergence (for RLHF and distillation) appear when the goal is not direct prediction but matching a distribution or a reference model.

**Sources:**
- ["Loss function"](https://en.wikipedia.org/wiki/Loss_function) (Wikipedia)
- ["What is a loss function?"](https://www.ibm.com/think/topics/loss-function) (IBM Think)

### Activation Function
<!-- index: Activation Function | Non-linearity applied after each weighted sum – historically ReLU, now GELU in transformers -->

The activation function is the non-linearity applied to each unit's weighted sum. Without it, stacking layers would collapse into a single linear transformation, so activation functions make depth meaningful. ReLU (max(0, x)) was the historical default once deep networks took off, cheap and resistant to vanishing gradients. GELU is the activation inside the feed-forward sub-layer of most modern transformers, including GPT and BERT variants. Softmax sits at the output of a classifier or language model, turning logits into a probability distribution over classes or vocabulary tokens. Sigmoid and tanh survive mostly in older gated architectures such as LSTMs.

**Sources:**
- ["Activation function"](https://en.wikipedia.org/wiki/Activation_function) (Wikipedia)
- ["Gaussian Error Linear Units (GELUs)"](https://arxiv.org/abs/1606.08415) (arXiv, Hendrycks & Gimpel)

### Dropout
<!-- index: Dropout | Randomly zeros ~10–50% of activations during training to prevent overfitting – disabled at inference -->

Dropout is a regularization technique that randomly zeros a fraction of activations during training – typically 10 to 50 percent – and rescales the rest, forcing the network not to rely on any single unit. At inference time, dropout is turned off and the full network is used. Introduced by Srivastava, Hinton et al. in 2014, it was one of the tricks that made training large deep networks reliable before normalization layers and modern initialization schemes matured. Dropout is still common in vision and speech models, though in current LLM pre-training it is often set to zero because the dataset is large enough that overfitting is not the dominant concern.

**Sources:**
- ["Dropout: A Simple Way to Prevent Neural Networks from Overfitting"](https://jmlr.org/papers/v15/srivastava14a.html) (JMLR, Srivastava et al. 2014)

### Batch Normalization and Layer Normalization
<!-- index: Batch Normalization and Layer Normalization | BatchNorm rescales across the batch; LayerNorm rescales across features – transformers use LayerNorm -->

Normalization layers rescale activations during training so that the inputs to each layer have a more stable distribution, which lets the optimizer use larger learning rates and reduces sensitivity to weight initialization. Batch normalization (Ioffe & Szegedy, 2015) normalizes across the batch dimension and became standard in convolutional networks. Layer normalization (Ba, Kiros & Hinton, 2016) normalizes across the feature dimension within a single example, which works better for variable-length sequences and is the form used inside every transformer block. RMSNorm is a simplified variant – dropping the mean-centering step – used in Llama and other current open-weight model families because it is cheaper without measurable quality loss.

**Sources:**
- ["Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift"](https://arxiv.org/abs/1502.03167) (arXiv, Ioffe & Szegedy 2015)
- ["Layer Normalization"](https://arxiv.org/abs/1607.06450) (arXiv, Ba, Kiros & Hinton 2016)
- ["Root Mean Square Layer Normalization"](https://arxiv.org/abs/1910.07467) (arXiv, Zhang & Sennrich 2019)

### Regularization
<!-- index: Regularization | Techniques to prevent overfitting: L1/L2 weight decay, dropout, early stopping, data augmentation -->

Regularization is any technique that discourages the model from fitting the training data too closely, to improve performance on unseen data. L2 regularization, also called weight decay, penalizes large weights and is built into AdamW. L1 regularization adds a penalty proportional to the absolute weight value, which tends to drive weights all the way to zero and produce sparse models. Dropout, early stopping, data augmentation, and label smoothing are also regularizers in a broad sense – each constrains what the model can memorize. Modern large models lean more on scale and data than on heavy explicit regularization.

**Sources:**
- ["Regularization (mathematics)"](https://en.wikipedia.org/wiki/Regularization_(mathematics)) (Wikipedia)
- ["What is regularization?"](https://www.ibm.com/think/topics/regularization) (IBM Think)

### Vanishing and Exploding Gradients
<!-- index: Vanishing and Exploding Gradients | Gradients shrink or blow up in deep networks – fixed by residuals, normalization, and gradient clipping -->

In a deep network, gradients are products of many per-layer Jacobians, and that product can shrink toward zero (vanishing) or blow up (exploding) as it propagates back through many layers. Vanishing gradients stall learning in early layers, exploding gradients cause numerical instability and NaN losses. Pascanu, Mikolov & Bengio's 2013 analysis of recurrent networks is the standard reference. Much of modern deep learning practice exists in part to control this – LSTM gating, residual connections, normalization layers, careful weight initialization (Xavier, He), and gradient clipping during training.

**Sources:**
- ["On the difficulty of training Recurrent Neural Networks"](https://arxiv.org/abs/1211.5063) (arXiv, Pascanu, Mikolov & Bengio 2013)
- ["Vanishing gradient problem"](https://en.wikipedia.org/wiki/Vanishing_gradient_problem) (Wikipedia)

### Residual Connection (Skip Connection)
<!-- index: Residual Connection (Skip Connection) | Adds input directly to layer output (f(x) + x) so layers learn only the residual – enables very deep networks -->

A residual connection adds a layer's input directly to its output – y = f(x) + x – so the layer only has to learn the difference from the identity rather than the full transformation. Introduced in ResNet (He et al., 2015), this change made it practical to train networks hundreds of layers deep, where previously training had collapsed past roughly twenty layers. Every transformer block uses residual connections twice, around the attention sub-layer and around the feed-forward sub-layer, which lets transformers scale to dozens or hundreds of layers without the gradient pathologies that plagued earlier deep architectures.

**Sources:**
- ["Deep Residual Learning for Image Recognition"](https://arxiv.org/abs/1512.03385) (arXiv, He et al. 2015)
- ["Residual neural network"](https://en.wikipedia.org/wiki/Residual_neural_network) (Wikipedia)

> **Mix-up: Neural network vs. deep learning vs. machine learning** These are nested, not synonymous. Machine learning is the broad field of models that learn from data and includes tree ensembles (XGBoost, random forests), kernel methods (SVMs), and probabilistic graphical models alongside neural networks. A neural network is one model class within ML. Deep learning is the subset of neural networks with many hidden layers. Linear regression is machine learning but not a neural network. A two-layer MLP is a neural network but rarely called deep learning. When a business stakeholder says "we need ML for this," they usually mean supervised learning on tabular data, where tree-based models still tend to outperform neural networks on small and medium-sized datasets and gradient boosting trains in minutes on a laptop. Reaching for deep learning by default for problems that fit in a spreadsheet is a common and expensive mistake in applied ML.
>
> **Sources:**
> - ["What's the difference between AI, ML, and Deep Learning?"](https://blogs.nvidia.com/blog/whats-difference-artificial-intelligence-machine-learning-deep-learning-ai/) (NVIDIA)
> - ["Why do tree-based models still outperform deep learning on tabular data?"](https://arxiv.org/abs/2207.08815) (arXiv, Grinsztajn, Oyallon & Varoquaux 2022)

## Training Mechanics

### Epoch, Batch, and Iteration
<!-- index: Epoch, Batch, and Iteration | Epoch: full data pass; batch: subset per optimizer step; iteration: one optimizer step -->

Terms often conflated when discussing training duration and throughput. An epoch is one full pass through the training dataset. A batch (or mini-batch) is the subset of examples processed in a single forward-and-backward pass before the optimizer updates weights. An iteration is one such optimizer step over one batch, so iterations per epoch equals dataset size divided by batch size. Batch size has effects in two directions at once: smaller batches inject gradient noise that can improve generalization, while larger batches keep accelerators saturated and reduce wall-clock training time. Reporting "we trained for 100,000 steps" and "we trained for 3 epochs" describe different quantities, and the conversion depends on dataset and batch size.

**Sources:**
- ["Linear regression: Hyperparameters"](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters) (Google ML Crash Course)
- ["Stochastic gradient descent"](https://en.wikipedia.org/wiki/Stochastic_gradient_descent) (Wikipedia)

### Train, Validation, Test Split
<!-- index: Train, Validation, Test Split | Three-way partition: train to fit, validation to tune, test for final unbiased estimate -->

A three-way partition of the labeled data used to develop a model. The training set is what the optimizer sees and fits parameters to. The validation set, sometimes called the development set, is used for model selection and hyperparameter tuning, including choices like learning rate, architecture size, and when to stop training. The test set is held out and touched only once, at the end, to produce an unbiased estimate of generalization. Typical splits range from 60/20/20 to 80/10/10 depending on dataset size, with very large datasets often using smaller validation and test fractions in absolute terms. A common malpractice in applied ML is repeatedly evaluating on the test set during development, which silently turns it into a second validation set and inflates reported performance.

**Sources:**
- ["Training, validation, and test data sets"](https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets) (Wikipedia)
- ["Training and test sets"](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets) (Google ML Crash Course)

### Cross-Validation (K-fold)
<!-- index: Cross-Validation (K-fold) | Trains K times rotating which fold is validation – averages to a stable performance estimate -->

A resampling procedure that partitions the training data into K equal-sized folds, then trains and evaluates K times, rotating which fold serves as validation while the remaining K-1 folds are used for fitting. The K results are averaged to produce a more stable estimate of model performance than any single train/validation split, which helps when data is limited and a single held-out fold would be too small to draw conclusions from. Typical K values are 5 or 10. The cost is K times the compute of a single training run, which is why cross-validation is common in classical ML and rare in frontier LLM pre-training. Stratified variants preserve class proportions in each fold for classification problems.

**Sources:**
- ["Cross-validation: evaluating estimator performance"](https://scikit-learn.org/stable/modules/cross_validation.html) (scikit-learn)
- ["Cross-validation (statistics)"](https://en.wikipedia.org/wiki/Cross-validation_(statistics)) (Wikipedia)

### Overfitting and Underfitting
<!-- index: Overfitting and Underfitting | Overfitting: fits noise (high train, low valid loss); underfitting: low capacity (both losses high) -->

The two failure modes a model can fall into relative to the underlying signal in the data. Overfitting means the model has memorized idiosyncrasies and noise in the training set, producing high training accuracy and noticeably worse performance on unseen data. Underfitting means the model lacks the capacity, features, or training time to capture the actual structure, producing poor performance on both training and validation data. The standard diagnostic is to plot training and validation loss against epochs: a widening gap with training loss continuing down while validation loss flattens or rises indicates overfitting, while both curves stuck at high loss indicates underfitting. Remedies include adding regularization, gathering more data, or reducing capacity for overfitting, and increasing capacity, training longer, or improving features for underfitting.

**Sources:**
- ["What is overfitting?"](https://www.ibm.com/think/topics/overfitting) (IBM Think)
- ["What is underfitting?"](https://www.ibm.com/think/topics/underfitting) (IBM Think)
- ["Overfitting"](https://en.wikipedia.org/wiki/Overfitting) (Wikipedia)

### Bias-Variance Tradeoff
<!-- index: Bias-Variance Tradeoff | Prediction error = bias (underfitting) + variance (sensitivity to sample) + irreducible noise -->

A decomposition of expected generalization error into three additive components: bias from oversimplified modeling assumptions that prevent capturing the true signal, variance from sensitivity to fluctuations in the particular training sample, and an irreducible noise term inherent to the problem. High-bias models underfit, high-variance models overfit, and most ML design choices – model capacity, regularization strength, ensemble size, amount of training data – amount to repositioning the model along this tradeoff. The formal decomposition was set out by Geman, Bienenstock, and Doursat in their 1992 paper "Neural Networks and the Bias/Variance Dilemma," which remains the standard reference. Deep learning has complicated the classical picture with phenomena like double descent, where very overparameterized models can generalize well despite the textbook prediction of catastrophic variance.

**Sources:**
- ["Bias-variance tradeoff"](https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff) (Wikipedia)
- ["Neural Networks and the Bias/Variance Dilemma"](https://direct.mit.edu/neco/article/4/1/1/5648/Neural-Networks-and-the-Bias-Variance-Dilemma) (Geman, Bienenstock, Doursat, 1992)

### Hyperparameter
<!-- index: Hyperparameter | Config set before training (learning rate, batch size, dropout, etc.) – tuned on the validation set -->

A configuration value set before training begins, rather than learned by the optimizer during training. Examples include the learning rate, batch size, number of layers, embedding dimension, dropout rate, weight decay coefficient, and number of attention heads. Hyperparameters are tuned on the validation set using methods that range from manual sweeps and grid search to random search and Bayesian optimization, with Bergstra and Bengio's 2012 result showing that random search outperforms grid search at equal compute budgets. Hyperparameter choices interact – the best learning rate depends on batch size and architecture – which is why automated tuning frameworks treat the full joint space rather than optimizing one knob at a time.

**Sources:**
- ["What is hyperparameter tuning?"](https://www.ibm.com/think/topics/hyperparameter-tuning) (IBM Think)
- ["Tuning the hyper-parameters of an estimator"](https://scikit-learn.org/stable/modules/grid_search.html) (scikit-learn)
- ["Random Search for Hyper-Parameter Optimization"](https://www.jmlr.org/papers/v13/bergstra12a.html) (Bergstra & Bengio, JMLR 2012)

### Early Stopping
<!-- index: Early Stopping | Halt training when validation loss stops improving – prevents overfitting past best checkpoint -->

A regularization technique that halts training once validation loss stops improving for a configured number of evaluation steps, called the patience. The intuition is that continuing to train past the point of best validation performance pushes the model into the overfitting regime, where additional epochs fit training noise rather than signal. Early stopping is cheap to implement, requires no extra hyperparameters beyond patience and a monitoring metric, and stacks with other regularization methods like dropout and weight decay rather than replacing them. Most training frameworks expose it as a callback that also restores the best checkpoint seen during the run.

**Sources:**
- ["Early stopping"](https://en.wikipedia.org/wiki/Early_stopping) (Wikipedia)
- ["EarlyStopping callback"](https://keras.io/api/callbacks/early_stopping/) (Keras)

> **Mix-up: Parameter vs. hyperparameter** Parameters are the weights the optimizer learns during training and that constitute the trained model artifact. Hyperparameters are the dials a human or tuning algorithm sets before training and refines against the validation set. In LLM contexts, "a 70B-parameter model" refers to learned weights stored on disk after training, while "we tuned the learning rate and batch size" refers to hyperparameters that shaped how those weights were produced. This is a distinct confusion from the earlier Parameters mix-up about tokens and context window – here the issue is conflating what the optimizer produces with what the optimizer is told to do.
>
> **Sources:**
> - ["Hyperparameter (machine learning)"](https://en.wikipedia.org/wiki/Hyperparameter_(machine_learning)) (Wikipedia)
> - ["What is hyperparameter tuning?"](https://www.ibm.com/think/topics/hyperparameter-tuning) (IBM Think)

> **Mix-up: Validation set vs. test set** Validation is for tuning, test is for the final report. The moment you look at test-set numbers and use what you saw to change anything – model architecture, hyperparameter, feature, prompt, decoding strategy – the test set has become another validation set, and any subsequently reported numbers are no longer an honest estimate of generalization. A large fraction of published benchmark results suffer from this through repeated leaderboard submissions and informal "let me just check one more thing" iterations. Dwork et al.'s 2015 Science paper "The Reusable Holdout" formalized the problem and proposed differentially private mechanisms that allow a holdout set to be queried many times without the usual statistical decay, the closest thing to a principled remedy.
>
> **Sources:**
> - ["The reusable holdout: Preserving validity in adaptive data analysis"](https://www.science.org/doi/10.1126/science.aaa9375) (Dwork et al., Science 2015)
> - ["Training, validation, and test data sets"](https://en.wikipedia.org/wiki/Training,_validation,_and_test_data_sets) (Wikipedia)

## Pre-Transformer Architectures

### Convolutional Neural Network (CNN)
<!-- index: Convolutional Neural Network (CNN) | Filters sliding over input detect local patterns – translation-equivariant and parameter-efficient on images -->

A neural network architecture built around learnable convolutional filters that slide across an input and detect local patterns – edges and textures in early layers, more abstract shapes and objects in deeper layers. Parameter sharing across spatial positions gives CNNs translation equivariance and reduces parameter counts versus fully-connected networks on image data. CNNs dominated computer vision from AlexNet's 2012 ImageNet win through the ResNet era, with LeNet, VGG, Inception, and ResNet as the canonical lineage. Vision Transformers (ViT) have since matched or surpassed CNNs on many benchmarks given enough data, but CNNs remain the default for edge deployment, on-device inference, and smaller training budgets where their inductive bias toward locality pays off.

**Sources:**
- ["Gradient-Based Learning Applied to Document Recognition"](http://yann.lecun.com/exdb/publis/pdf/lecun-98.pdf) (LeCun et al., 1998 – LeNet paper)
- ["What are Convolutional Neural Networks?"](https://www.ibm.com/think/topics/convolutional-neural-networks) (IBM Think)
- ["Convolutional neural network"](https://en.wikipedia.org/wiki/Convolutional_neural_network) (Wikipedia)

### Recurrent Neural Network (RNN)
<!-- index: Recurrent Neural Network (RNN) | Processes sequences step-by-step via hidden state – poor gradient flow on long sequences -->

A neural network that processes sequences one element at a time, maintaining a hidden state that is updated at each step and carried forward as a running summary of everything seen so far. This recurrence lets the network handle variable-length inputs and was the default approach to language modeling, machine translation, and speech recognition before 2017. Vanilla RNNs are hard to train on long sequences because gradients propagated through many time steps either vanish or explode, which limits how far back useful signal can flow. Their sequential computation also resists GPU parallelism, since step t+1 cannot start until step t finishes – a constraint transformers were designed to escape.

**Sources:**
- ["What are Recurrent Neural Networks?"](https://www.ibm.com/think/topics/recurrent-neural-networks) (IBM Think)
- ["Recurrent neural network"](https://en.wikipedia.org/wiki/Recurrent_neural_network) (Wikipedia)

### LSTM and GRU
<!-- index: LSTM and GRU | Gated RNN variants that fix vanishing gradients – LSTM uses 3 gates, GRU uses 2 -->

Gated variants of the RNN designed to fix the vanishing-gradient problem and let networks learn longer-range dependencies. The Long Short-Term Memory cell (Hochreiter & Schmidhuber, 1997) introduces an explicit memory cell guarded by input, forget, and output gates that decide what to write, retain, and emit. The Gated Recurrent Unit (Cho et al., 2014) collapses LSTM's gating into a simpler two-gate design with comparable performance on many tasks and fewer parameters. Together they dominated sequence modeling for roughly a decade and powered production systems including Google Translate's pre-2017 neural machine translation stack. They remain in active use for time-series forecasting, low-resource settings, and on-device sequence tasks where transformer memory and compute are excessive.

**Sources:**
- ["Long Short-Term Memory"](https://www.bioinf.jku.at/publications/older/2604.pdf) (Hochreiter & Schmidhuber, 1997 – Neural Computation)
- ["Learning Phrase Representations using RNN Encoder-Decoder for Statistical Machine Translation"](https://arxiv.org/abs/1406.1078) (Cho et al., 2014 – GRU paper, arXiv:1406.1078)
- ["Long short-term memory"](https://en.wikipedia.org/wiki/Long_short-term_memory) (Wikipedia)

### Sequence-to-Sequence (seq2seq)
<!-- index: Sequence-to-Sequence (seq2seq) | Encoder RNN reads input into a context vector; decoder RNN generates output from it -->

The encoder-decoder paradigm introduced by Sutskever, Vinyals, and Le (2014) in which one RNN reads a variable-length input sequence and compresses it into a fixed-size context vector, and a second RNN generates a variable-length output sequence conditioned on that context. This framing unified machine translation, summarization, and dialogue under a single training objective and became the standard architecture for neural machine translation. The fixed-size bottleneck is also its main weakness – a single vector has to carry the entire meaning of a sentence regardless of length, which degrades sharply on long inputs. Seq2seq is the conceptual ancestor of the encoder-decoder transformer (T5, BART), which keeps the encoder-decoder split but replaces the recurrence with attention.

**Sources:**
- ["Sequence to Sequence Learning with Neural Networks"](https://arxiv.org/abs/1409.3215) (Sutskever, Vinyals & Le, 2014 – arXiv:1409.3215)
- ["Seq2seq"](https://en.wikipedia.org/wiki/Seq2seq) (Wikipedia)

### Bahdanau Attention
<!-- index: Bahdanau Attention | Decoder attends over all encoder states with learned alignment weights – fixed the seq2seq bottleneck -->

The first widely-adopted attention mechanism in deep learning, introduced by Bahdanau, Cho, and Bengio (2014) to fix the fixed-size context bottleneck in vanilla seq2seq. Instead of compressing the entire input into one vector, the decoder at each output step computes a weighted combination of all encoder hidden states, with weights produced by a small feed-forward alignment network – effectively letting the decoder "look back" at relevant parts of the source sentence as it generates each target token. The change immediately improved long-sentence translation quality and made attention the standard component in neural machine translation systems. It is the direct precursor to transformer self-attention – see the "Attention Mechanism" and "Self-Attention" entries for the modern formulation, which generalizes Bahdanau's decoder-over-encoder attention into attention within a single sequence and drops the recurrence entirely.

**Sources:**
- ["Neural Machine Translation by Jointly Learning to Align and Translate"](https://arxiv.org/abs/1409.0473) (Bahdanau, Cho & Bengio, 2014 – arXiv:1409.0473)
- ["Attention (machine learning)"](https://en.wikipedia.org/wiki/Attention_(machine_learning)) (Wikipedia)

> **Mix-up: RNN vs. transformer** Both process sequences but consume them in different ways, and the distinction explains most of the modern scaling story. RNNs read tokens one at a time, with step t+1 depending on the hidden state from step t – computation is sequential and resists GPU parallelism, which is why RNN training never scaled past a few hundred million parameters in practice. Transformers process all tokens in a sequence simultaneously at training time via self-attention, which is why they scale to hundreds of billions of parameters on current hardware. The catch is that transformer decoding at inference time is still sequential token-by-token (modulo speculative decoding), since each generated token feeds into the next step's attention – this is why the KV cache exists. See the KV Cache entry for how that incremental decoding is made efficient.
>
> **Sources:**
> - ["Attention Is All You Need"](https://arxiv.org/abs/1706.03762) (Vaswani et al., 2017 – arXiv:1706.03762)
> - ["The Illustrated Transformer"](https://jalammar.github.io/illustrated-transformer/) (Jay Alammar)

## Classical ML Algorithms

Pre-deep-learning algorithms that an AI professional is expected to recognize by name. Most production ML in industry still runs on them.

### Linear and Logistic Regression
<!-- index: Linear and Logistic Regression | Linear minimizes squared error; logistic applies sigmoid for binary classification -->

Linear regression fits a line or hyperplane through the data by minimizing squared error between predictions and observed values – the workhorse of forecasting and continuous prediction for over a century. Logistic regression passes a linear combination of features through a sigmoid function to produce a probability between zero and one, making it the workhorse of binary classification on tabular data such as churn, default, and conversion modeling. Both are fast to train, easy to interpret coefficient by coefficient, and remain baselines that more complex models often fail to beat on modestly sized tabular datasets. The final softmax layer of an LLM is structurally a multi-class generalization of logistic regression, applied across the entire token vocabulary at every position.

**Sources:**
- ["Linear Models"](https://scikit-learn.org/stable/modules/linear_model.html) (scikit-learn)
- ["Logistic regression"](https://en.wikipedia.org/wiki/Logistic_regression) (Wikipedia)
- ["What is logistic regression?"](https://www.ibm.com/think/topics/logistic-regression) (IBM Think)

### K-Means Clustering
<!-- index: K-Means Clustering | Partitions data into K clusters by nearest-centroid assignment – sensitive to init, assumes spherical clusters -->

An unsupervised algorithm that partitions data into K clusters by iteratively assigning each point to its nearest centroid and then recomputing each centroid as the mean of its assigned points, repeating until assignments stop changing. It is the canonical "clustering" algorithm and is what non-specialists usually mean when they say "let's cluster the customers." Results depend heavily on initialization (k-means++ is the standard fix), K must be chosen up front, and the algorithm assumes roughly spherical, equally sized clusters. When those assumptions break, DBSCAN or hierarchical clustering are common alternatives.

**Sources:**
- ["Clustering: K-means"](https://scikit-learn.org/stable/modules/clustering.html#k-means) (scikit-learn)
- ["k-means clustering"](https://en.wikipedia.org/wiki/K-means_clustering) (Wikipedia)

### Decision Tree and Random Forest
<!-- index: Decision Tree and Random Forest | Decision tree partitions by info gain; Random Forest ensembles trees on bootstrap samples for tabular baselines -->

A decision tree recursively partitions the feature space by selecting, at each node, the feature and threshold that best separate the target variable according to a criterion such as Gini impurity or information gain. A single tree is interpretable but tends to overfit. Random Forest, introduced by Leo Breiman in 2001, is an ensemble of many decision trees, each trained on a bootstrap sample of the data with a randomized subset of features available at each split, with predictions averaged across trees. The result is insensitive to feature scaling, handles mixed numeric and categorical inputs, and serves as a first baseline for any tabular supervised problem.

**Sources:**
- ["Random Forests"](https://link.springer.com/article/10.1023/A:1010933404324) (Breiman 2001, Machine Learning journal)
- ["Ensemble methods: Random Forests"](https://scikit-learn.org/stable/modules/ensemble.html#random-forests) (scikit-learn)
- ["Random forest"](https://en.wikipedia.org/wiki/Random_forest) (Wikipedia)

### Gradient Boosting (XGBoost, LightGBM, CatBoost)
<!-- index: Gradient Boosting (XGBoost, LightGBM, CatBoost) | Sequentially builds shallow trees on residual errors – dominates tabular data in fraud, credit, and forecasting -->

A supervised ensemble method that builds shallow decision trees sequentially, where each new tree is fit to the residual errors of the current ensemble, gradually reducing prediction error through gradient descent in function space. Three implementations dominate production use: XGBoost (Chen and Guestrin, KDD 2016), LightGBM from Microsoft, and CatBoost from Yandex. Each adds engineering refinements such as histogram-based split finding, leaf-wise growth, and native categorical handling. Gradient boosting remains the algorithm to beat on structured tabular data and is the default in fraud detection, credit scoring, learning-to-rank, click-through-rate prediction, and demand forecasting.

**Sources:**
- ["XGBoost: A Scalable Tree Boosting System"](https://arxiv.org/abs/1603.02754) (Chen and Guestrin, arXiv)
- ["Gradient-boosted trees"](https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosted-trees) (scikit-learn)
- ["Gradient boosting"](https://en.wikipedia.org/wiki/Gradient_boosting) (Wikipedia)

### Principal Component Analysis (PCA)
<!-- index: Principal Component Analysis (PCA) | Projects data onto top-K orthogonal axes of maximum variance – cheap linear dim-reduction before clustering -->

A linear dimensionality-reduction technique that finds the orthogonal axes along which the data has maximum variance and projects the data onto the top K of them, compressing many correlated features into a smaller set of uncorrelated components. PCA predates modern embedding methods by decades and is still the right tool when interpretability, training cost, and predictable behavior matter more than capturing non-linear structure. Common uses include preprocessing before clustering, visualization of high-dimensional data in two or three dimensions, and noise reduction. For non-linear structure, t-SNE and UMAP are the usual successors.

**Sources:**
- ["Decomposition: PCA"](https://scikit-learn.org/stable/modules/decomposition.html#pca) (scikit-learn)
- ["Principal component analysis"](https://en.wikipedia.org/wiki/Principal_component_analysis) (Wikipedia)

> **Mix-up: "Just use deep learning."** Boards and executives often treat deep learning as the default answer to every prediction problem, on the assumption that newer is better. On tabular data with modest feature counts and row counts in the millions rather than billions, gradient boosting outperforms deep learning at a fraction of the training and serving cost, and with better interpretability. Benchmark studies have shown XGBoost beating recent deep models for tabular data, including on the datasets those models were designed around, with less tuning. The right question for a new ML project is "what is the structure of our data," not "do we have GPUs available." For most enterprise fraud, churn, pricing, and forecasting work, the answer is still a boosted tree.
>
> **Sources:**
> - ["Tabular Data: Deep Learning is Not All You Need"](https://arxiv.org/abs/2106.03253) (Shwartz-Ziv and Armon, arXiv)
> - ["XGBoost: A Scalable Tree Boosting System"](https://arxiv.org/abs/1603.02754) (Chen and Guestrin, arXiv)

## Prompting and Inference

### Prompt
<!-- index: Prompt | Structured input providing context, instructions, and format expectations for an LLM -->

A structured input designed to instruct, direct, or constrain an LLM's response. A prompt sets context, provides knowledge and restrictions, and tells the model what information matters and what the output should look like. Prompts can include task definitions, context examples, system instructions, and input data.

**Sources:**
- ["Prompt Engineering for LLMs"](https://www.gravitee.io/blog/prompt-engineering-for-llms) (Gravitee)

> **Mix-up: Prompt vs. query vs. question vs. input** In casual usage these are synonyms, but in technical and contractual contexts they are not. A prompt is the full structured input to the model, typically combining a system message, developer instructions, retrieved context, few-shot examples, conversation history, and the user's latest turn. A query is the narrower retrieval-side concept, the string used to search a vector store or search index. A question is one kind of user message inside a prompt. An input is the most generic term. Prompt engineering, query rewriting for RAG, and user-message validation are three different engineering disciplines, and conflating them produces job descriptions and SOWs that no one can deliver against.

### Prompt Engineering
<!-- index: Prompt Engineering | Designing and refining LLM inputs via techniques like few-shot, CoT, and role assignment -->

The practice of designing and refining input instructions given to a generative AI model to produce more accurate, relevant, or useful outputs. Prompt engineering involves understanding how a model interprets language and may include techniques such as few-shot prompting, chain-of-thought prompting, and role assignment.

**Sources:**
- ["Prompt engineering"](https://en.wikipedia.org/wiki/Prompt_engineering) (Wikipedia)

### System Prompt
<!-- index: System Prompt | Instructions framing model role and behavior, separate from user task input – e.g. "you are a helpful assistant" -->

A category of instructions that frame the model's role and behavior (for example, "you are a helpful assistant"), distinct from the user's specific task input.

**Sources:**
- ["Prompt Engineering for LLMs"](https://www.gravitee.io/blog/prompt-engineering-for-llms) (Gravitee)

### Zero-shot Prompting
<!-- index: Zero-shot Prompting | Task performance with no examples, relying on pre-training knowledge – works well with instruction-tuned models -->

A prompting approach where the model performs a task without seeing any task-specific examples in the prompt, relying entirely on knowledge gained during pre-training and its general understanding of language. For example, asking an instruction-tuned LLM to classify the sentiment of a sentence with no labeled examples in the prompt relies on zero-shot capabilities. Zero-shot prompting is less resource-intensive than few-shot and works well with instruction-tuned models. The term is related to but distinct from "zero-shot learning," a pre-LLM concept (formalized by Palatucci et al. at NeurIPS 2009) referring to a model's ability to classify instances of classes it never saw during training.

**Sources:**
- ["Few-Shot and Zero-Shot Learning"](https://medium.com/@anicomanesh/mastering-few-shot-and-zero-shot-learning-in-llms-a-deep-dive-into-cross-domain-generalization-b33f779f5259) (Medium, Arash Nicoomanesh)
- ["Zero-shot and few-shot learning"](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/zero-shot-learning) (Microsoft Learn)

### One-shot Learning
<!-- index: One-shot Learning | Prompting with a single example – often the largest performance jump is zero-shot to one-shot -->

Prompting the model with a single example of the desired input-output pattern before asking it to perform the task. The largest performance gain often occurs when moving from zero-shot to one-shot, since a single example provides context the model can pattern-match against.

**Sources:**
- ["0-Shot vs Few-Shot vs Partial-Shot Examples"](https://promptengineering.org/0-shot-vs-few-shot-vs-partial-shot-examples-in-language-model-learning/) (PromptEngineering.org)

### Few-shot Learning
<!-- index: Few-shot Learning | Providing 2–10 examples before the task – increases token cost and sensitivity to example selection -->

Prompting the model with multiple examples, typically 2 to 10, before the actual task so the model can learn the format and style. Few-shot prompting consists of a prompt with triples of (input, output) examples that the model uses to infer the task structure. The downside is increased token cost and sensitivity to example selection.

**Sources:**
- ["What are few-shot, zero-shot, and one-shot learning in LLMs"](https://www.c-sharpcorner.com/article/what-are-few-shot-zero-shot-and-one-shot-learning-in-llms/) (C# Corner)
- ["Chain-of-Thought Prompting Elicits Reasoning"](https://arxiv.org/abs/2201.11903) (Wei et al.)

### In-context Learning (ICL)
<!-- index: In-context Learning (ICL) | LLM ability to adapt from prompt context without weight updates – few-shot and zero-shot are both ICL -->

An emergent capability of LLMs where the model incorporates arbitrary contextual information provided in the input prompt at inference time, without any changes to its parameters. Few-shot and zero-shot prompting are forms of in-context learning.

**Sources:**
- ["What is In-Context Learning (ICL)?"](https://www.ibm.com/think/topics/in-context-learning) (IBM)

> **Mix-up: "The AI is learning from our conversations."** Boards and legal teams frequently raise this as if every keystroke into a chatbot retrains the frontier model. Vendor documentation contradicts this assumption. OpenAI excludes ChatGPT Business, Enterprise, Edu, and API content from training by default, Anthropic does not train on commercial customer inputs by default, and Google's Gemini for Workspace makes the same commitment. Consumer products differ, and the user-facing "Improve the model for everyone" toggle in ChatGPT is the lever, not the memory toggle. Data residency and training-use are governed by the contract and the tier, not by whether the chat "felt" like it remembered something.
>
> **Sources:**
> - ["Memory FAQ"](https://help.openai.com/en/articles/8590148-memory-faq) (OpenAI)
> - [privacy documentation](https://privacy.claude.com/en/articles/10023555-how-do-you-use-personal-data-in-model-training) (Anthropic)

### Chain-of-Thought (CoT) Prompting
<!-- index: Chain-of-Thought (CoT) Prompting | Instructing an LLM to show intermediate reasoning steps – only reliably improves ~100B+ param models -->

A prompt engineering technique that instructs LLMs to show their reasoning by generating intermediate steps before delivering final answers. CoT was introduced by Wei et al. in 2022 and works by combining few-shot prompting with intermediate reasoning, prompting models with triples of (input, chain of thought, output) rather than just input-output pairs. CoT only yields performance gains in models around 100 billion parameters or larger. Smaller models tend to produce illogical chains.

**Sources:**
- ["What Is Chain-of-Thought Prompting?"](https://aws.amazon.com/what-is/chain-of-thought-prompting/) (AWS)
- ["Chain-of-Thought Prompting"](https://learnprompting.org/docs/intermediate/chain_of_thought) (LearnPrompting)

> **Mix-up: Reasoning vs. thinking vs. chain of thought** With the rise of o-series and Claude extended-thinking models, executives now ask whether the model "really thinks." Chain of thought is a technique that induces intermediate tokens before the final answer. Reasoning models are trained to use long chains of thought by default. Anthropic's research, "Reasoning models don't always say what they think," shows that the visible chain of thought is not a faithful transcript of the model's internal computation. The model sometimes reaches an answer one way and produces a plausible-looking derivation after the fact. Audit teams treat visible reasoning traces as evidence of how a decision was reached, when the trace is itself a generated artifact that may omit the actual cause of the output.

### Temperature
<!-- index: Temperature | Controls output randomness – lower favors high-probability tokens; 0 is greedy decoding -->

A parameter for adjusting the output of LLMs that controls the randomness of generated text during inference. LLMs predict each next token according to a probability distribution. Temperature modifies this distribution so that lower values make high-probability tokens more likely to be selected, while higher values increase the likelihood of selecting less probable tokens. At temperature 0, sampling effectively becomes greedy decoding. Many current frontier models restrict sampling parameters. Claude 4.7 and later accept only the default temperature, and Google deprecated temperature, top-p, and top-k starting with Gemini 3.6.

**Sources:**
- ["What is LLM Temperature?"](https://www.ibm.com/think/topics/llm-temperature) (IBM)
- ["LLM Temperature, Top-P, and Top-K Explained"](https://machinelearningplus.com/gen-ai/llm-temperature-top-p-top-k-explained/) (Machine Learning Plus)
- ["Thinking configuration"](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration) (Claude API Docs)
- ["What's new in Gemini 3.6 Flash and 3.5 Flash-Lite"](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.6) (Google)

> **Mix-up: Temperature equals creativity** "Turn up the temperature to make it more creative" is common shorthand and misleading. Temperature controls randomness, not creativity. At high values it produces output that is more varied but also more incoherent and more prone to factual errors, because low-probability tokens include both inventive continuations and outright nonsense. Teams that crank temperature up for marketing copy and then complain about hallucinations are using the wrong dial. A more reliable path to varied output is better prompting and example diversity at a moderate temperature.
>
> **Sources:**
> - ["What is LLM Temperature?"](https://www.ibm.com/think/topics/llm-temperature) (IBM)

### Top-K Sampling
<!-- index: Top-K Sampling | Retains only the K highest-probability tokens before sampling – cuts the tail without reweighting survivors -->

A filtering step that keeps only the K highest-probability tokens from the model's vocabulary and discards the rest before sampling the next token. Top-k doesn't change the relative probabilities of surviving tokens. It just cuts the tail.

**Sources:**
- ["Temperature & Top-K in LLM Inference"](https://medium.com/@AdithyaGiridharan/temperature-top-k-in-llm-inference-what-actually-happens-inside-the-model-60d1769a9dce) (Medium, Adithya Giridharan)

### Top-P (Nucleus) Sampling
<!-- index: Top-P (Nucleus) Sampling | Selects the smallest token set whose cumulative probability exceeds p – more adaptive than top-K -->

A dynamic alternative to top-K that selects the smallest set of top tokens whose cumulative probability exceeds a threshold p. A top-p close to 1 includes a large portion of the vocabulary and yields more random output. A top-p close to 0 considers only the very top tokens for more deterministic output. As the Temperature entry notes, many current frontier models no longer accept a custom top-p.

**Sources:**
- ["Understanding temperature, top_p, top_k"](https://aviralrma.medium.com/understanding-llm-parameters-c2db4b07f0ee) (Medium, Aviral Verma)

### Inference
<!-- index: Inference | Running a trained model to generate outputs – LLM inference is autoregressive and memory-bound -->

The process of running a trained model to generate outputs. Inference is distinct from training and has different computational characteristics. The decoding phase of LLM inference generates tokens one at a time because transformer architectures are autoregressive, which makes it memory-bound.

**Sources:**
- ["Accelerating LLM Inference Throughput via Asynchronous KV Cache Prefetching"](https://arxiv.org/abs/2504.06319) (arXiv)

> **Mix-up: Inference vs. training compute** When boards discuss "AI compute," they picture the headline-grabbing training runs that cost hundreds of millions of dollars. Training is a one-time or infrequent capital event, while inference is a continuous operating expense that scales with usage and, at production volume, dominates total spend. Industry estimates put steady-state inference at roughly 80% of enterprise AI infrastructure cost. The two phases have different hardware profiles, with training bottlenecked by floating-point throughput and inter-GPU bandwidth, and inference bottlenecked by memory bandwidth and latency-sensitive scheduling. Treating "GPU spend" as one undifferentiated line item obscures the fact that the levers (quantization, distillation, caching, batching, routing to smaller models) are inference-side.
>
> **Sources:**
> - ["Optimizing Inference Costs"](https://www.mirantis.com/blog/inference-costs/) (Mirantis)

### Autoregressive Generation
<!-- index: Autoregressive Generation | Generates a sequence one token at a time, each conditioned on all prior tokens – the default for LLMs -->

The standard LLM generation method: produce output one token at a time, left to right, each token conditioned on all before it. This sequential dependency makes decoding memory-bound and makes latency scale with output length – unlike diffusion language models (dLLMs), which refine all tokens in parallel.

### Test-Time Compute
<!-- index: Test-Time Compute | Compute spent at inference – more reasoning time produces better answers, a new scaling axis -->

The amount of computational resources spent during inference, particularly when models are allowed to "think" longer before producing an answer. Reasoning models like OpenAI o1, DeepSeek R1, and Qwen QwQ implement test-time compute by reasoning at inference time, a new scaling law where greater inference compute produces better answers. DeepSeek-R1 matched o1 on reasoning benchmarks by generating 10 to 100 times more tokens per query than non-reasoning models, reflecting the inference-time compute paradigm both systems use.

**Sources:**
- ["Mechanisms for test-time compute"](https://www.innovationendeavors.com/insights/mechanisms-for-test-time-compute) (Innovation Endeavors)
- ["Scaling Laws"](https://newsletter.semianalysis.com/p/scaling-laws-o1-pro-architecture-reasoning-training-infrastructure-orion-and-claude-3-5-opus-failures) (SemiAnalysis)
- ["Inference-Time Scaling"](https://introl.com/blog/inference-time-scaling-research-reasoning-models-december-2025) (Introl)

### Reasoning Model
<!-- index: Reasoning Model | Generates extended chain-of-thought at inference before answering – OpenAI o1 (Sept 2024) was the first widely available -->

A model that spends time "thinking" before giving an answer, typically by generating extended chain-of-thought reasoning at inference time. OpenAI's o1, released in September 2024, was the first widely available reasoning model and is trained via reinforcement learning to improve implicit search via chain of thought. The o-series, since retired in favor of newer GPT models, used opaque reasoning, where users saw that the model was thinking but didn't have access to the full reasoning trace.

**Sources:**
- ["o1: A Technical Primer"](https://www.lesswrong.com/posts/byNYzsfFmb2TpYFPW/o1-a-technical-primer) (LessWrong)
- ["What Is Test-Time Compute?"](https://aiweekly.co/learning-ai/deep-learning/what-test-time-compute-how-ai-models-think-they-answer) (AI Weekly)

### KV Cache (Key-Value Cache)
<!-- index: KV Cache (Key-Value Cache) | Stores key/value tensors to avoid recomputation – grows linearly with context, becoming a GPU memory bottleneck -->

A memory structure in transformer inference that stores intermediate key and value tensors from the attention mechanism so they don't need to be recomputed at each decoding step. The KV cache grows linearly with context length, and its memory footprint can exceed a single GPU's high-bandwidth memory for large models or long contexts, making it a bottleneck for LLM inference.

**Sources:**
- ["Efficient Memory Management for Large Language Model Serving with PagedAttention"](https://arxiv.org/abs/2309.06180) (Kwon et al., 2023 – vLLM paper)

### Prompt Caching
<!-- index: Prompt Caching | API feature that reuses cached KV state for repeated prompt prefixes at ~2.5–10% of normal input token cost -->

A production-API feature that caches transformer KV-cache state for a prompt prefix so that subsequent requests sharing that prefix skip the prefill computation and are billed at a steep discount. Anthropic's Claude API marks cacheable blocks with `cache_control: { type: "ephemeral" }` and prices cache reads at 2.5% to 10% of the base input price depending on the model, with a default 5-minute TTL and an optional 1-hour TTL at higher write cost. AWS Bedrock, OpenAI, and Google offer comparable features. Prompt caching is the mechanism that makes Cache-Augmented Generation, long system prompts, and few-shot prefixes economically viable at scale.

**Sources:**
- ["Prompt caching"](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) (Claude API Docs)
- ["Prompt caching for faster model inference"](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html) (Amazon Bedrock)

### Latency
<!-- index: Latency | Time from request to response – in LLM inference, driven by KV cache management and autoregressive decoding -->

The time delay between a request being sent and the response being received. In LLM inference, latency is heavily influenced by KV cache management and the autoregressive decoding process.

### Throughput
<!-- index: Throughput | Tokens or requests per unit time – LLM serving trades it against latency via prefill-decode disaggregation -->

The number of tokens or requests a system can process per unit time. LLM serving involves a tradeoff between latency-sensitive decoding and throughput-oriented prefill phases, which has driven trends toward prefill-decode disaggregation across separate GPUs.

**Sources:**
- ["DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving"](https://arxiv.org/abs/2401.09670) (Zhong et al., 2024)

## Training and Alignment

### Reinforcement Learning from Human Feedback (RLHF)
<!-- index: Reinforcement Learning from Human Feedback (RLHF) | Collect preferences, train reward model, fine-tune LLM with RL – aligns outputs to human values -->

A machine learning technique that uses human feedback to optimize models to align with human preferences. RLHF typically unfolds in three stages: starting with a pre-trained model, collecting human preference data (such as rankings of model outputs), training a separate reward model on those preferences, and then fine-tuning the LLM using reinforcement learning with that reward model. The reward model acts as the reward function during the RL fine-tuning phase since humans cannot practically score every step.

**Sources:**
- ["What is RLHF?"](https://aws.amazon.com/what-is/reinforcement-learning-from-human-feedback/) (AWS)
- ["What is RLHF?"](https://www.ovhcloud.com/en/learn/what-is-rlhf/) (OVHcloud)

### Reinforcement Learning from AI Feedback (RLAIF)
<!-- index: Reinforcement Learning from AI Feedback (RLAIF) | RLHF variant using an LLM instead of humans to generate preferences – matches RLHF on summarization and dialogue -->

A variant of RLHF that uses a ready-made LLM to mimic the job of human annotators, creating AI-generated preferences instead of human-labeled ones. On tasks like summarization and producing helpful or non-offensive dialogue, RLAIF matches and sometimes outperforms RLHF.

**Sources:**
- ["Reinforcement learning with human feedback"](https://www.superannotate.com/blog/rlhf-for-llm) (SuperAnnotate)

### Supervised Fine-Tuning (SFT)
<!-- index: Supervised Fine-Tuning (SFT) | Fine-tunes a model on high-quality human-written examples – typically precedes RLHF in the training pipeline -->

A training stage where the model is fine-tuned on a small dataset of high-quality human-written answers to align its outputs with those answers. SFT typically precedes RLHF in the training pipeline.

**Sources:**
- ["Training language models to follow instructions with human feedback"](https://arxiv.org/abs/2203.02155) (Ouyang et al., 2022 – InstructGPT paper)

### Direct Preference Optimization (DPO)
<!-- index: Direct Preference Optimization (DPO) | Fine-tunes on human preference data without a separate reward model – simpler alternative to RLHF -->

A method that fine-tunes a language model to fit human feedback without the explicit reward model and reinforcement learning loop used in PPO-based RLHF. DPO matches or exceeds RLHF on tasks like summarization while being simpler to implement.

**Sources:**
- ["Direct Preference Optimization"](https://www.superannotate.com/blog/direct-preference-optimization-dpo) (SuperAnnotate)

### Alignment
<!-- index: Alignment | Research ensuring AI behavior matches human values – key methods include RLHF, Constitutional AI, and DPO -->

The research area focused on ensuring AI systems behave in accordance with human values and intentions. Alignment includes techniques like RLHF, Constitutional AI, and DPO, and quality control matters most for high-stakes use cases.

**Sources:**
- ["LLM alignment to human values and goals"](https://toloka.ai/blog/llm-alignment-to-human-values-and-goals/) (Toloka)

### Constitutional AI (CAI)
<!-- index: Constitutional AI (CAI) | Model critiques and refines its own outputs against a predefined set of principles -->

An alignment approach developed by Anthropic that gives an AI system a set of principles (a "constitution") against which it can evaluate its own outputs. Rather than relying on human feedback alone, the model critiques and refines its own responses based on predefined principles, then trains on the self-generated preference data. Anthropic released a new constitution for Claude in January 2026 that ranked four values: safety, ethical behavior, compliance with guidelines, and helpfulness. A second version in December 2026 reframed it around Claude's role and character, with safety still the highest priority.

**Sources:**
- ["Constitutional AI: Harmlessness from AI Feedback"](https://www.anthropic.com/research/constitutional-ai-harmlessness-from-ai-feedback) (Anthropic)
- ["Anthropic's New AI Constitution"](https://www.aiwithsuny.com/p/anthropic-constitution) (AI with Suny)
- ["Updating Claude's constitution"](https://www.anthropic.com/news/updating-claudes-constitution) (Anthropic, December 2026)

### Hallucination
<!-- index: Hallucination | Fluent but ungrounded output generated by predicting likely tokens, not verified facts -->

When AI models generate text that appears credible and authoritative but is not grounded in accurate facts or evidence. Hallucinations range from outputs with fabricated specifics layered on a correct topic to entirely invented claims. They emerge from the model's pattern-matching: the system produces what statistically "should" come next based on training data, not what exists in reality. LLMs predict tokens given previous tokens and have no inherent understanding of the limits of their own knowledge.

**Sources:**
- ["Understanding LLM hallucinations"](https://www.glean.com/perspectives/when-llms-hallucinate-in-enterprise-contexts-and-how-contextual-grounding) (Glean)

> **Mix-up: Hallucination vs. lying vs. being wrong** Non-technical users often say "the model lied to me," which anthropomorphizes the system and invites the wrong remediation. A hallucination is fluent and plausible output unsupported by training data or external evidence. The model is not concealing a true answer it knows. It is producing the statistically likely continuation of the prompt without any internal mechanism for verifying truth. Recent academic work formalizes this as an inherent property of next-token prediction rather than a bug to be fully patched. The remediation is grounding in trusted sources, retrieval, and human review, not prompt-level accusations or threats.
>
> **Sources:**
> - ["What are AI hallucinations?"](https://www.ibm.com/think/topics/ai-hallucinations) (IBM)
> - ["Hallucination is Inevitable"](https://arxiv.org/abs/2401.11817) (arXiv 2401.11817)

### Grounding
<!-- index: Grounding | Connecting model output to real-world facts or trusted data sources to prevent hallucination -->

Connecting model outputs to real-world facts or trusted data sources so responses are based on verifiable information rather than just learned patterns. A strict definition from Lee and colleagues in 2024 requires that, given some contextual information, the LLM uses all essential knowledge from that context and adheres to its scope, without hallucinating any information.

**Sources:**
- ["How Well Do Large Language Models Truly Ground?"](https://arxiv.org/abs/2311.09069) (Lee et al., 2024)

### Retrieval-Augmented Generation (RAG)
<!-- index: Retrieval-Augmented Generation (RAG) | Retriever fetches relevant data from an external knowledge base before LLM generation -->

An architecture for optimizing LLM performance by connecting the model with external knowledge bases, allowing it to reference authoritative information outside its training data before generating a response. The term was coined by Patrick Lewis and colleagues in a 2020 paper. A typical RAG system consists of a knowledge base, a retriever that searches the knowledge base for relevant data, an integration layer that constructs a new prompt with retrieved context, and a generator (the LLM) that produces the final output.

**Sources:**
- ["What is RAG?"](https://www.ibm.com/think/topics/retrieval-augmented-generation) (IBM)
- ["What is RAG?"](https://aws.amazon.com/what-is/retrieval-augmented-generation/) (AWS)

### Cache-Augmented Generation (CAG)
<!-- index: Cache-Augmented Generation (CAG) | Preloads fixed knowledge as KV-cache, skipping retrieval – simpler than RAG for static corpora -->

An alternative to RAG in which a fixed knowledge corpus is preloaded into the model's context, often as a precomputed KV-cache state, so no retrieval step runs at query time. The term was introduced by Chan, Chen, Cheng, and Huang in their 2024 paper "Don't Do RAG: When Cache-Augmented Generation Is All You Need for Knowledge Tasks." CAG trades RAG's dynamic retrieval pipeline (vector store, retriever, reranker) for a simpler architecture that exploits modern long-context windows and prompt-cache features in production LLM APIs. It works well when the knowledge base is small, static, and fits in context, and degrades when the corpus is large or updated frequently.

**Sources:**
- ["Don't Do RAG: When Cache-Augmented Generation Is All You Need for Knowledge Tasks"](https://arxiv.org/abs/2412.15605) (Chan et al., 2024)
- ["Optimizing LLMs with cache augmented generation"](https://developer.ibm.com/articles/awb-llms-cache-augmented-generation/) (IBM)

> **Mix-up: RAG vs. CAG vs. prompt caching** These three are often conflated in vendor blog posts but operate at different layers. RAG is an *application architecture* that fetches relevant documents per query from an external store. CAG is an *application architecture* that skips retrieval and preloads the whole corpus into the model's context. Prompt caching is a *platform feature* offered by LLM APIs that caches transformer KV state across requests so a repeated prompt prefix is not re-billed at full input cost. RAG and CAG are mutually exclusive design choices, while prompt caching is orthogonal and typically makes CAG economical in production. Treating them as a single decision produces bad procurement criteria like "do we use RAG or caching?" when the real questions are "is our corpus static and small enough to fit in context?" (RAG vs. CAG) and separately "are we paying full input price for repeated prefixes?" (whether to enable prompt caching).

### Agentic RAG
<!-- index: Agentic RAG | Agent loop drives retrieval and query reformulation for multi-hop questions – higher latency than standard RAG -->

A pattern in which retrieval is driven by an agent loop rather than a single retrieve-then-generate pass. The agent can reformulate the query, decompose multi-hop questions, issue follow-up retrievals based on intermediate results, call external tools, and decide when it has enough context to answer. Compared to classical RAG, agentic RAG handles ambiguous or multi-step queries better at the cost of higher latency and token spend, and it shifts evaluation focus from retrieval precision to whole-trajectory correctness.

**Sources:**
- ["What is Agentic RAG?"](https://weaviate.io/blog/what-is-agentic-rag) (Weaviate)
- ["Advanced RAG Techniques for High-Performance LLM Applications"](https://neo4j.com/blog/genai/advanced-rag-techniques/) (Neo4j)

### Memory (Conversational)
<!-- index: Memory (Conversational) | Persistent storage that recalls user facts across sessions via engineered retrieval and reinjection -->

Persistent storage features in consumer AI products that recall facts about the user across sessions. OpenAI's Memory FAQ documents that ChatGPT memory is an engineered retrieval layer outside the model: salient facts from prior chats are stored against the user's account and re-injected into the system prompt at the start of new sessions. Claude offers similar features.

> **Mix-up: Memory vs. context vs. training data** Users describe ChatGPT or Claude as "remembering" them and infer that the model is learning from their conversations. Three different time horizons are at play. Training data shapes the weights once and permanently. The context window holds information only for the current request. Memory features persist user-scoped facts across sessions without altering the underlying model. The weights of GPT-4o or Claude Sonnet do not change because you told ChatGPT you are vegetarian. Conflating these leads to bad governance decisions, such as assuming that turning off memory protects proprietary data from being absorbed into a future model release when the relevant control is the data-training opt-out.
>
> **Sources:**
> - ["Memory FAQ"](https://help.openai.com/en/articles/8590148-memory-faq) (OpenAI)

### Guardrails
<!-- index: Guardrails | Input/output monitors that detect and block harmful or policy-violating content -->

Safeguards designed to monitor model inputs and outputs to detect and block potentially harmful content. Guardrails span input screening, content filtering, ethical prompt engineering, and continuous monitoring of outputs for jailbreak attempts.

**Sources:**
- ["Next-generation Constitutional Classifiers"](https://www.anthropic.com/research/next-generation-constitutional-classifiers) (Anthropic)

### Jailbreak
<!-- index: Jailbreak | Crafted input that tricks an LLM into producing content it would otherwise refuse -->

A technique that circumvents an LLM's safety guardrails to elicit harmful information. Jailbreaks attack the model's alignment layer, where a user crafts inputs that cause the model to violate its own safety policies and produce content it was trained to refuse.

### Prompt Injection
<!-- index: Prompt Injection | Untrusted content carries instructions the model follows as if from the developer (OWASP LLM01) -->

An attack on the surrounding application, where untrusted content (a web page being summarized, a document being analyzed, an email being processed) carries instructions that the model follows as if they came from the developer, causing it to leak data, call tools, or override business logic. OWASP's LLM Top 10 lists prompt injection as LLM01, the top risk, in both its 2025 and 2026 editions.

> **Mix-up: Jailbreak vs. prompt injection** These are often used interchangeably in press coverage, but the defenses are different. Jailbreak attacks the model's alignment, and defenses live in RLHF, content filters, and constitutional classifiers. Prompt injection attacks the application around the model, and defenses live in input validation, output handling, tool-call authorization, and instruction-hierarchy enforcement. A CAIO who treats them as the same category will under-invest in one or the other.
>
> **Sources:**
> - [OWASP Top 10 for LLM Applications, 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/)

### Bias
<!-- index: Bias | Systematic favor/disfavor of groups from data inequities, non-representative sampling, or design -->

A model's tendency to produce outputs that systematically favor or disfavor certain groups, outputs, or framings. NIST Special Publication 1270 distinguishes at least three technical meanings: systemic bias from historical inequities in training data, statistical and computational bias from non-representative sampling or algorithmic choices, and human cognitive bias introduced by developers and users.

> **Mix-up: "The model is biased."** "Bias" in everyday speech means unfairness toward a group, but in ML it has at least three distinct technical meanings. A model can be statistically biased (poorly calibrated on a subgroup) without being unfair in the colloquial sense, and it can be socially biased even when its statistics look balanced. Treating "bias" as a single complaint produces single-point remediations like "add more data," when NIST recommends layered controls across pre-processing, in-processing, post-processing, and governance. Requiring teams to name which kind of bias they are mitigating raises the quality of the conversation.
>
> **Sources:**
> - ["Towards a Standard for Identifying and Managing Bias in Artificial Intelligence"](https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence) (NIST SP 1270)

### Provenance
<!-- index: Provenance | Origin metadata (creator, date, tools, transformations) for verification – EU AI Act Art. 50 applies since Aug 2026 -->

A claim about origin – who created a piece of data or content, when, with what tools, and through which subsequent transformations – that travels with the artifact so a downstream consumer can verify it without trusting the intermediate parties. In AI the term splits cleanly along two axes. Data provenance covers the training side: what corpus a model was trained on, whether the data was scraped or licensed, and whether consent or copyright constraints apply. Content provenance covers the output side: whether a given image, audio clip, video, or block of text was generated or edited by an AI system. Both have moved from research concerns to compliance ones with the EU AI Act's Article 50 transparency obligations, which have applied since 2 August 2026 and require machine-readable disclosure of AI-generated content (the AI Omnibus gave generative systems already on the market before that date until 2 December 2026 to comply with the marking rule). The Act names no specific technology. The voluntary Code of Practice published in June 2026 expects providers to layer methods – metadata where the format supports it, plus an imperceptible watermark except on very short text. C2PA Content Credentials and Watermarking, both covered below, are the main ways to do each.

**Sources:**
- ["PROV-Overview"](https://www.w3.org/TR/prov-overview/) (W3C, 2013)
- ["Article 50: Transparency Obligations for Providers and Deployers of Certain AI Systems"](https://artificialintelligenceact.eu/article/50/) (EU Artificial Intelligence Act)
- ["What Is Digital Provenance? Definition and Standards"](https://truescreen.io/articles/digital-provenance/) (Truescreen)
- ["EU AI Omnibus Agreement: Postponed High-Risk Deadlines and Other Key Changes"](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) (Gibson Dunn)
- ["Code of Practice on Transparency of AI-Generated Content"](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content) (European Commission)

> **Mix-up: Provenance vs. lineage** Provenance answers "where did this come from and can I trust it?" Lineage answers "how did it get here?" A model card listing the datasets used to train a model is provenance work. A diagram showing how a row in a feature store was joined, filtered, and aggregated from three upstream tables is lineage work. The two are routinely conflated because vendors selling "data observability" products bundle them, but the audit obligations differ. Regulators ask for provenance evidence (consent, licensing, origin), while reliability teams ask for lineage evidence (impact analysis, root cause).
>
> **Sources:**
> - ["Data Lineage vs Data Provenance"](https://atlan.com/data-lineage-vs-data-provenance/) (Atlan)

### Data Lineage
<!-- index: Data Lineage | Recorded flow of data through transformations – necessary but not sufficient for provenance -->

The recorded flow of data through transformations across systems: which source tables fed which derived tables, which jobs ran them, which columns were dropped or renamed, and which downstream artifacts depend on the result. Lineage is a reliability and impact-analysis tool. When an upstream column changes type, lineage answers "what breaks." In ML pipelines lineage extends from raw ingest through feature engineering to the training run and the deployed model artifact, and standards like OpenLineage define a vendor-neutral event schema that tools such as Airflow, dbt, Spark, and Flink emit so a single graph can be assembled across a heterogeneous stack. Lineage is necessary but not sufficient for Provenance. It tells you the path data took, but not whether the original source was legitimate.

**Sources:**
- ["OpenLineage Specification"](https://openlineage.io/docs/spec/object-model) (OpenLineage / LF AI & Data)
- ["What is Data Lineage?"](https://www.ibm.com/think/topics/data-lineage) (IBM)

### C2PA / Content Credentials
<!-- index: C2PA / Content Credentials | Cryptographically signed manifest tracking generation, edits, and AI status – covers the metadata layer of EU AI Act Art. 50 marking -->

An open standard from the Coalition for Content Provenance and Authenticity (C2PA), founded in 2021 by Adobe, Microsoft, Intel, Arm, BBC, and Truepic, for embedding a cryptographically signed manifest – called a Content Credential – into a media file. The manifest records the capture device or generating model, the tools used, whether the content was AI-generated, and every meaningful edit, with each assertion signed by the actor that made it. Verification is third-party: a viewer fetches the public key, validates the signature chain, and renders a tamper-evident history without trusting the platform serving the file. Adoption shifted from optional to expected over 2025–2026. Pixel 10 signs camera photos and Galaxy S25 marks AI-edited images, LinkedIn and TikTok display a verification icon, and OpenAI attaches Content Credentials to supported generated media. For EU AI Act Article 50, C2PA can supply the metadata layer that the Code of Practice expects alongside Watermarking.

**Sources:**
- ["C2PA Technical Specifications"](https://spec.c2pa.org/specifications/specifications/2.5/index.html) (C2PA, version 2.5)
- ["Content Authenticity Initiative"](https://contentauthenticity.org/) (Adobe / CAI)
- ["C2PA Adoption Status 2026"](https://www.eyesift.com/faq/c2pa-content-credentials-2026-cryptographic-provenance-adoption/) (Eyesift)

> **Mix-up: Visible labels vs. watermarks vs. C2PA manifests** Press coverage uses "watermark" to mean all three, but they are different mechanisms with different failure modes. A visible label is a sticker rendered into the pixels or the UI ("Made with AI") and is trivially cropped or removed. A watermark is a statistical or perceptual perturbation embedded in the signal itself, surviving format conversions but degrading under heavy editing and rewriting. A C2PA manifest is signed metadata attached to the file, which survives intact until someone re-encodes without preserving it, at which point the signature is gone entirely – not weakened. The three sit at different points on the robustness-vs-verifiability curve, and a serious compliance posture uses more than one.
>
> **Sources:**
> - ["Draft guidelines on the implementation of the transparency obligations for certain AI systems under Article 50 of the AI Act"](https://digital-strategy.ec.europa.eu/en/library/draft-guidelines-implementation-transparency-obligations-certain-ai-systems-under-article-50-ai-act) (European Commission)

### C2PA Text Embedding (Unstructured Text Manifests)
<!-- index: C2PA Text Embedding | C2PA method hiding a signed manifest in plain text via invisible Unicode variation selectors – implemented by Encypher -->

The section of the C2PA specification (still marked as under review in version 2.5) that embeds a Content Credential manifest directly into plain text, where there is no file container to hold metadata. The manifest store is serialized to bytes and each byte is mapped to one of the 256 Unicode variation selectors (U+FE00–U+FE0F and U+E0100–U+E01EF), non-rendering code points that ride along invisibly when text is copied between chat windows, documents, and CMSs. A hard binding hashes the NFC-normalized visible text so any edit breaks verification, while an optional soft binding lets a verifier recover the manifest after edits. The spec calls this a last resort for when no other embedding method is feasible, since tools that strip or normalize invisible characters remove the manifest entirely. Encypher, whose maintainers co-chair the C2PA Text Task Force and authored the section, ships the reference implementation as an open-source SDK, and the approach gives AI text a cryptographic complement to statistical text Watermarking.

**Sources:**
- ["C2PA Specification 2.3"](https://spec.c2pa.org/specifications/specifications/2.3/specs/_attachments/C2PA_Specification.pdf) (C2PA)
- [encypherai/encypher-ai](https://github.com/encypherai/encypher-ai) (GitHub)
- ["Embedded metadata in plain text"](https://www.unicode.org/L2/L2026/26042-embedded-metadata-in-plain-text.pdf) (Unicode L2/26-042)

### Watermarking
<!-- index: Watermarking | Hidden machine-detectable signal in AI output (pixels, audio phase, biased tokens) – fragile to paraphrase -->

Embedding a hidden, machine-detectable signal in an AI-generated output – pixel-level perturbations in an image, a phase shift in audio, or a biased token-sampling pattern in text – so that a verifier holding the right key can later test whether a given artifact came from a particular model, without the signal being visible to humans. For text the canonical approach is the green-list scheme of Kirchenbauer et al. (2023), where the model softly increases the probability of tokens in a pseudo-random "green" subset seeded from prior tokens, and the detector measures green-token overrepresentation against a null hypothesis. For images and audio the perturbations are usually in a learned latent space and tuned to survive common transformations. The two open questions are robustness (translation, paraphrase, heavy edits, and intentional adversarial scrubbing degrade detection) and key management (publishing the detector publicly is what makes the watermark useful for third-party verification, but also what makes it attackable). See the SynthID entry below for Google DeepMind's production implementation.

**Sources:**
- ["A Watermark for Large Language Models"](https://arxiv.org/abs/2301.10226) (Kirchenbauer et al., 2023)
- ["Reducing Risks Posed by Synthetic Content"](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-4.pdf) (NIST AI 100-4, 2024)

### SynthID
<!-- index: SynthID | Google DeepMind watermarking for text, image, audio, and video – adopted by OpenAI, ElevenLabs, Kakao May 2026 -->

Google DeepMind's production watermarking system, covering text (SynthID-Text), image (SynthID-Image, used in Imagen and applied to Gemini's image outputs), audio (SynthID-Audio in Lyria), and video (SynthID-Video in Veo). For text it modifies the sampling distribution of a generating model so a downstream detector can score a passage as watermarked or not, with a published *Nature* paper reporting that watermarked Gemini responses were indistinguishable from unwatermarked ones across roughly 20 million user-rated conversations. SynthID-Text was open-sourced in October 2024 and in May 2026 OpenAI, Kakao, and ElevenLabs announced they would adopt SynthID while Google expanded detection to Search and Chrome, the moment the system shifted from "Google claims" to "third parties can verify." Limitations carry over from the underlying Watermarking literature – paraphrase, translation, and short factual answers degrade detection – which is why Google pairs SynthID with C2PA Content Credentials on image and video outputs rather than relying on watermarking alone.

**Sources:**
- ["Scalable watermarking for identifying large language model outputs"](https://www.nature.com/articles/s41586-024-08025-4) (Dathathri et al., Nature, 2024)
- ["SynthID"](https://deepmind.google/models/synthid/) (Google DeepMind)
- ["Google DeepMind is making its AI text watermark open source"](https://www.technologyreview.com/2024/10/23/1106105/google-deepmind-is-making-its-ai-text-watermark-open-source/) (MIT Technology Review)
- ["Google launches SynthID AI content detector"](https://blog.google/innovation-and-ai/products/google-synthid-ai-content-detector/) (Google)

### Model Card
<!-- index: Model Card | Structured doc covering intended use, training data, evaluations, and limitations – feeds EU AI Act technical documentation -->

A short structured document, proposed by Mitchell et al. at the 2019 FAT* conference, that ships alongside a trained model and discloses its intended use, training data summary, evaluation results disaggregated across demographic and intersectional groups, known limitations, ethical considerations, and out-of-scope uses. The format was deliberately modeled on hardware datasheets, a one-stop reference for the engineer integrating the component. Adoption is now near-universal at the artifact level: every Hugging Face model has a `README.md` that doubles as a model card, frontier labs publish multi-page cards for each new release (Llama, Claude, Gemini, GPT-class models), and the EU AI Act treats model cards as part of the technical documentation that providers of general-purpose AI models must maintain. Quality varies widely. Many cards omit the disaggregated evaluation results that were the original point, so the existence of a card is weaker evidence of due diligence than its specific contents.

**Sources:**
- ["Model Cards for Model Reporting"](https://arxiv.org/abs/1810.03993) (Mitchell et al., FAT* 2019)
- ["Model Cards"](https://huggingface.co/docs/hub/model-cards) (Hugging Face)

### Datasheet for Datasets
<!-- index: Datasheet for Datasets | Template documenting dataset creation, representation, preprocessing, and uses – adoption lags Model Cards -->

A documentation template proposed by Gebru et al. (CACM 2021), the dataset-side counterpart to a Model Card, that records why a dataset was created, how it was collected, who or what it represents, what preprocessing was applied, which uses it was designed to support, and which uses the creators consider inappropriate. The motivating observation was that ML datasets had been treated as commodity inputs while hardware components shipped with rigorous datasheets, and that this asymmetry was producing models trained on data the model builders did not understand. Adoption has been uneven. Hugging Face supports Dataset Cards modeled on the template, and the EU AI Act's general-purpose AI obligations require training-data summaries that draw on the same fields, but voluntary academic adoption remains lower than for Model Cards.

**Sources:**
- ["Datasheets for Datasets"](https://arxiv.org/abs/1803.09010) (Gebru et al., CACM 2021)
- ["Dataset Cards"](https://huggingface.co/docs/hub/datasets-cards) (Hugging Face)

### Data Sovereignty
<!-- index: Data Sovereignty | Data is subject to laws of the jurisdiction where collected/stored – drives cloud-region and inference choices -->

The principle that data is subject to the laws and governance of the jurisdiction in which it is collected, stored, or processed. For AI this is a procurement and architecture constraint rather than an abstraction. A prompt sent to a hosted model, the retrieval corpus behind a RAG system, and any logged outputs all become data assets that may cross borders the moment inference runs in another region, so enterprises in regulated sectors increasingly require in-region inference endpoints, customer-managed encryption keys, and contractual commitments that data is neither trained on nor moved out of jurisdiction. The major cloud AI platforms now sell sovereign or in-region offerings in response (AWS European Sovereign Cloud, Azure and Google sovereign-cloud tiers), and European AI sovereignty is an explicit market position for labs such as Mistral AI. The driver is partly the EU's GDPR and partly the extraterritorial reach of the US CLOUD Act, which can compel US-headquartered providers to disclose data regardless of where it physically sits.

**Sources:**
- ["What is Data Sovereignty?"](https://www.ibm.com/think/topics/data-sovereignty) (IBM)
- ["Digital sovereignty"](https://digital-strategy.ec.europa.eu/en/policies/edic) (European Commission)

> **Mix-up: Data sovereignty vs. data residency vs. data localization** These travel together but are not synonyms. Residency is a statement of fact about where data physically sits ("our vectors live in eu-west-1"). Localization is a legal requirement that certain data stay in-country. Sovereignty is the broader question of whose laws govern the data wherever it sits, which is why choosing an EU region does not by itself defeat the US CLOUD Act if the provider is US-headquartered. A vendor answering a residency question ("we host in Frankfurt") has not answered the sovereignty question ("can a foreign government compel disclosure"). Pin down which of the three a compliance requirement actually demands before evaluating a deployment.

### Zero Data Retention (ZDR)
<!-- index: Zero Data Retention (ZDR) | Provider discards prompts/outputs after inference – contractual API tier, restricted for Anthropic's most capable models -->

A contractual commitment from a model provider that prompts and completions are processed in memory and not written to persistent storage once the request completes, so the provider keeps no log it could later review, disclose, or train on. ZDR is an enterprise API tier, not a default: OpenAI, Anthropic, Google, and Azure OpenAI offer it by agreement on eligible endpoints, while consumer chat apps and stateful features (file storage, conversation threads, batch jobs) fall outside it. Gateways such as OpenRouter let callers route only to ZDR-eligible providers. The tension is with abuse monitoring, which normally depends on retained logs. In June 2026 Anthropic released Claude Fable 5 and Mythos 5 with mandatory 30-day retention and human review for safety. Its docs still require 30-day retention for these and later "Covered Models" unless an organization qualifies to use them with ZDR. OpenAI took a different route with Private Safety Processing, previewed in August 2026 and rolling out since September, which scans traffic for misuse and emits only narrow safety signals so ZDR customers keep their guarantee.

**Sources:**
- ["Zero Data Retention (ZDR): What It Means for AI APIs"](https://openrouter.ai/blog/insights/zero-data-retention/) (OpenRouter)
- ["OpenAI previews zero-retention safety system as Anthropic requires data logs"](https://axios.com/2026/08/19/openai-previews-zero-retention-safety-system-as-anthropic-requires-data-logs) (Axios)
- ["API and data retention"](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) (Claude API Docs)
- ["Offering Zero Data Retention for frontier models"](https://openai.com/index/offering-zero-data-retention-for-frontier-models/) (OpenAI)
- ["Claude Fable data retention compliance"](https://jetstream.security/insights/claude-fable-data-retention-compliance/) (Jetstream Security)

> **Mix-up: ZDR vs. "no training on your data"** Most enterprise API terms already promise not to train on customer inputs, and that promise is often mistaken for ZDR. A provider can decline to train on your prompts and still retain them for 30 days for abuse monitoring, legal holds, or debugging. ZDR covers storage itself. It also binds only the provider: an application that calls a ZDR endpoint can still log every prompt on its own servers, so a vendor's "we use ZDR models" claim says nothing about the vendor's own retention.

## Architecture Variants

### Mixture of Experts (MoE)
<!-- index: Mixture of Experts (MoE) | Layer split into expert subnetworks routing a subset per token – higher compute efficiency than dense models -->

An architectural pattern for neural networks that splits the computation of a layer or operation into multiple "expert" subnetworks. In an MoE-based LLM, each feed-forward sub-layer in the decoder-only transformer is replaced with an MoE layer containing several feed-forward networks. A routing mechanism dynamically selects specific experts for each input token, activating only a subset of the overall parameters. Mistral's Mixtral 8x7B has eight expert feed-forward sub-networks per MoE layer, with two routed to per token. Because attention and embedding layers are shared rather than duplicated across experts, the total parameter count is approximately 47 billion (not the 56 billion the "8x7B" name suggests), with roughly 13 billion active during inference. MoE achieves higher compute efficiency than dense LLMs at the same parameter count.

**Sources:**
- ["Applying Mixture of Experts in LLM Architectures"](https://developer.nvidia.com/blog/applying-mixture-of-experts-in-llm-architectures/) (NVIDIA)
- ["Mixtral of Experts"](https://arxiv.org/abs/2401.04088) (Mistral, arXiv:2401.04088)
- ["Mixture-of-Experts (MoE) LLMs"](https://cameronrwolfe.substack.com/p/moe-llms) (Cameron Wolfe)

### Decoder-Only Architecture
<!-- index: Decoder-Only Architecture | Transformer with masked self-attention + feed-forward, used by GPT and most LLMs – optimized for generation -->

The architecture used by nearly all autoregressive LLMs, composed of transformer blocks containing masked self-attention and feed-forward sub-layers. GPT and most modern LLMs use this pattern, which is optimized for generative tasks.

**Sources:**
- ["LLM Architecture"](https://labelyourdata.com/articles/llm-fine-tuning/llm-architecture) (Label Your Data)

### Encoder-Decoder Architecture
<!-- index: Encoder-Decoder Architecture | Encodes input then decodes into output – used by T5, BART, FLAN-T5 as successor to RNN seq2seq -->

An architecture commonly used for tasks like translation, where one component encodes the input into a representation and another decodes that representation into output. The transformer encoder-decoder is the direct successor of the RNN-based seq2seq paradigm (see the Pre-Transformer Architectures section), inheriting the same encoder-decoder split while replacing recurrence with attention. T5, BART, and FLAN-T5 are classic encoder-decoder LLMs. SAM (Segment Anything Model) uses encoder-decoder for segmentation, with an image encoder, prompt encoder, and mask decoder. CLIP, by contrast, uses a dual-encoder design (parallel image and text encoders trained with contrastive loss to align them in a shared embedding space) rather than encoder-decoder.

**Sources:**
- ["Learning Transferable Visual Models From Natural Language Supervision"](https://arxiv.org/abs/2103.00020) (Radford et al., 2021)

### Multimodal Model
<!-- index: Multimodal Model | Foundation model that processes text, images, audio, and/or video together -->

A foundation model that combines language and vision (or other modalities) so it can process and connect multiple data types such as text, images, audio, and video. GPT-4V and Gemini are examples of large multimodal models.

**Sources:**
- ["What are Foundation Models"](https://www.iguazio.com/glossary/foundation-models/) (Iguazio)
- ["Foundation Models vs. Large Language Models"](https://agility-at-scale.com/ai/architecture/foundation-models-and-large-language-models/) (Agility at Scale)

> **Mix-up: Multimodal vs. multi-model** These near-homophones get swapped in slide decks regularly. A multimodal model is a single model that natively ingests and produces multiple input or output types. A multi-model system is an architecture that orchestrates several different models, typically routing requests among them or chaining their outputs. GPT-4o is multimodal. An enterprise stack that uses Claude for drafting, a small fine-tuned model for classification, and an embedding model for retrieval is multi-model. Confusing the two produces procurement errors, since "we need multimodal" is solved by a single vendor while "we need multi-model" is an integration and routing problem.

### Diffusion Model
<!-- index: Diffusion Model | Generates content by progressively denoising random noise – powers Stable Diffusion, DALL-E, Sora; text analog is the dLLM -->

A class of generative AI that creates new images, videos, or audio by starting with random noise and progressively removing it through learned denoising steps. Diffusion models work in two phases: forward diffusion (adding noise to training data) and reverse diffusion (learning to remove that noise). They power Stable Diffusion, DALL-E 2/3, Midjourney, Imagen, and Sora. The same iterative-denoising idea has been adapted to text in diffusion language models (dLLMs), which operate on discrete tokens rather than continuous pixels – see the next entry.

**Sources:**
- ["What are Diffusion Models?"](https://www.articsledge.com/post/diffusion-models) (Articsledge)

### Diffusion Language Model (dLLM)
<!-- index: Diffusion Language Model (dLLM) | Applies diffusion to text – denoises masked tokens in parallel instead of decoding left-to-right -->

A language model that generates text with a diffusion process instead of autoregressive, left-to-right decoding. Because text is discrete, it starts from a fully masked sequence and iteratively un-masks tokens in parallel across denoising steps, refining the whole output at once – the draw is speed, since parallel decoding can far outpace token-by-token generation. Examples include Inception's Mercury family and Google's Gemini Diffusion; unlike image/video diffusion, it denoises discrete tokens rather than continuous pixels.

**Sources:**
- ["Introducing Mercury"](https://www.inceptionlabs.ai/blog/introducing-mercury) (Inception)

### Generative Adversarial Network (GAN)
<!-- index: Generative Adversarial Network (GAN) | Generator vs. discriminator training loop – suffers mode collapse where diffusion models do not -->

A generative model introduced by Ian Goodfellow in 2014 in which two networks compete: one generates synthetic samples while the other distinguishes generated samples from real ones. Through adversarial training, the generator learns to produce realistic outputs. GANs often suffer "mode collapse," a limitation diffusion models avoid through gradual data smoothing.

**Sources:**
- ["GANs vs. Diffusion Models"](https://www.sapien.io/blog/gans-vs-diffusion-models-a-comparative-analysis) (Sapien)

## Efficiency and Compression

### Low-Rank Adaptation (LoRA)
<!-- index: Low-Rank Adaptation (LoRA) | Fine-tune by injecting small trainable low-rank matrices into frozen weights – adds <1% parameters -->

A parameter-efficient fine-tuning method that freezes the pre-trained model's weights and injects small trainable low-rank matrices into the layers, reducing trainable parameters by orders of magnitude. LoRA typically adds less than 1% of the model's parameters as adapters while preserving most of the fine-tuning quality.

**Sources:**
- [Sulbha Jain](https://sulbhajain.medium.com/efficient-llm-fine-tuning-with-lora-0f650497da8c) (Medium)
- ["Efficient Fine-Tuning with LoRA"](https://www.databricks.com/blog/efficient-fine-tuning-lora-guide-llms) (Databricks)

### QLoRA
<!-- index: QLoRA | LoRA on quantized 4-bit weights – enables fine-tuning a 65B model on a single 48GB GPU at full 16-bit quality -->

An extension of LoRA that enables fine-tuning on quantized weights, backpropagating gradients through a frozen, 4-bit quantized pre-trained model into low-rank adapters. The QLoRA paper reports it can fine-tune a 65 billion parameter model on a single 48GB GPU while preserving full 16-bit fine-tuning task performance.

**Sources:**
- ["Parameter-Efficient Fine-Tuning"](https://www.hopsworks.ai/dictionary/parameter-efficient-fine-tuning-of-llms) (Hopsworks)
- ["QLoRA: Efficient Finetuning of Quantized LLMs"](https://arxiv.org/abs/2305.14314) (Dettmers et al., 2023)

### Parameter-Efficient Fine-Tuning (PEFT)
<!-- index: Parameter-Efficient Fine-Tuning (PEFT) | Freezes bulk of model and fine-tunes a small subset – selective, reparameterization (LoRA), or additive methods -->

A family of methods that fine-tune a small subset of parameters in a pre-trained LLM while keeping the bulk of the model frozen. PEFT methods are classified into selective methods, reparameterization methods like LoRA, and additive methods.

**Sources:**
- [Hopsworks](https://www.hopsworks.ai/dictionary/parameter-efficient-fine-tuning-of-llms)
- ["What is parameter-efficient fine-tuning?"](https://www.ibm.com/think/topics/parameter-efficient-fine-tuning) (IBM)

### Quantization
<!-- index: Quantization | Reduce parameter precision from 32-bit float to 8-bit int or lower – shrinks memory and speeds inference -->

The process of reducing the precision or bit-width of the numerical values used to represent model parameters, typically from 32-bit floating-point down to 8-bit integers or lower. Lower precision reduces memory requirements and improves inference speed. Post-training quantization is applied after training is complete.

**Sources:**
- ["What is Quantization and Distillation of Models?"](https://medium.com/aimonks/what-is-quantization-and-distillation-of-models-a67e3a2dc325) (Medium, Sweety Tripathi)

### Knowledge Distillation
<!-- index: Knowledge Distillation | Large teacher trains a smaller student on soft probability distributions – carries more signal than hard labels -->

A model compression technique where knowledge from a large "teacher" model is transferred to a smaller "student" model that learns to approximate the teacher's behavior with fewer computational resources. The student model learns from the "soft" probability distributions of the teacher, which carry more information than simple correct/incorrect labels. DeepSeek-R1's distillation produced 1.5B, 7B, 8B, 14B, 32B, and 70B variants that transferred reasoning ability to smaller models.

**Sources:**
- ["What is LLM Distillation vs Quantization"](https://www.exxactcorp.com/blog/deep-learning/what-is-llm-distillation-vs-quantization) (Exxact)
- ["LLM distillation"](https://www.bentoml.com/llm/getting-started/llm-distillation) (BentoML)

### Pruning
<!-- index: Pruning | Compress model by removing redundant parameters – replaces near-zero values with zero (sparsity) -->

A model compression technique that reduces size or complexity by removing unnecessary or redundant parameters. Sparsity is one form, replacing near-zero values with zero.

**Sources:**
- ["Understanding Compression of Large Language Models"](https://medium.com/@sasirekharameshkumar/understanding-compression-of-large-language-models-2ee3b8a350a2) (Medium, Sasirekha Cota)

## Agentic Systems

### AI Agent
<!-- index: AI Agent | System that autonomously designs workflows and uses tools to complete multi-step tasks -->

A system or program that autonomously performs tasks on behalf of a user or another system by designing its workflow and using available tools. AI agents combine LLMs for reasoning and decision-making with tools for real-world interaction, and can complete multi-step tasks with limited human involvement.

**Sources:**
- ["What are Agentic Workflows?"](https://www.ibm.com/think/topics/agentic-workflows) (IBM)
- ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows) (Weaviate)

> **Mix-up: Agent vs. chatbot vs. assistant vs. copilot** These terms have drifted under marketing pressure, but the engineering distinctions still matter for risk. A chatbot is conversation-first and reactive, answering questions inside its own window. A copilot, in the sense Microsoft and GitHub popularized, is embedded inside an existing application and makes contextual suggestions the human accepts, edits, or rejects. An assistant is the broadest term, denoting a general-purpose conversational helper. An agent is the category with real autonomy: it plans multi-step workflows, calls tools and APIs, and takes actions in external systems with limited human approval per step. The risk profile rises across that progression, because an agent can move money, send email, and modify records, while a chatbot can only generate text. OWASP publishes a separate Top 10 for agentic applications because agentic systems expand the attack surface.
>
> **Sources:**
> - [OWASP GenAI Security Project](https://genai.owasp.org/)

### Agentic Workflow
<!-- index: Agentic Workflow | Connected agent steps – patterns include reflection, tool use, planning, and multi-agent collaboration -->

A series of connected steps dynamically executed by an agent (or series of agents) to achieve a specific task or goal. Common design patterns include reflection (the LLM examines its own work), tool use (the LLM uses tools for information gathering or action), planning (the LLM creates and executes a multi-step plan), and multi-agent collaboration.

**Sources:**
- ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows) (Weaviate)
- ["Ready for AI Automation?"](https://www.alvarezandmarsal.com/insights/ready-ai-automation-use-large-language-model-agentic-workflow-power-your-business) (Alvarez & Marsal)

### Tool Use / Function Calling
<!-- index: Tool Use / Function Calling | LLM calls external functions with structured arguments to retrieve data or execute tasks -->

A feature that allows LLMs to call external program functions or tools to interact with external systems, retrieve new data, or execute tasks. The model is given a list of available functions described with schemas, and when relevant, it outputs a structured request to invoke one with appropriate arguments. Function calling is what makes agentic AI applications work.

**Sources:**
- ["Function calling and tool use"](https://docs.modular.com/max/serve/function-calling/) (Modular Docs)

### Model Context Protocol (MCP)
<!-- index: Model Context Protocol (MCP) | Open standard for AI access to external data/systems – Anthropic Nov 2024, Linux Foundation AAIF since Dec 2025 -->

An open standard developed by Anthropic and released in November 2024 that provides a universal method for connecting AI assistants to external data sources and systems. MCP defines a standardized framework for integrating AI systems with external data sources and tools, and uses three core primitives: tools (executable functions), resources (file-like structured data), and prompts (predefined templates). In March 2025, OpenAI officially adopted MCP across its products including the ChatGPT desktop app. In December 2025 Anthropic donated MCP to the Agentic AI Foundation (AAIF), a Linux Foundation directed fund co-founded with Block and OpenAI, making the protocol vendor-neutral.

**Sources:**
- ["Introducing the Model Context Protocol"](https://www.anthropic.com/news/model-context-protocol) (Anthropic)
- ["Model Context Protocol"](https://en.wikipedia.org/wiki/Model_Context_Protocol) (Wikipedia)
- ["Donating the Model Context Protocol and establishing the Agentic AI Foundation"](https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation) (Anthropic)

### Memory (Agent Context)
<!-- index: Memory (Agent Context) | Agent context retention: short-term in-context, long-term via external vector stores -->

In agentic systems, memory refers to the ability of agents to retain context, learn from past actions, and adapt over time, combining short-term context with long-term memory that persists across steps and sessions. Short-term memory uses in-context learning, while long-term memory typically uses external vector stores with fast retrieval.

**Sources:**
- ["What Are Agentic Workflows?"](https://www.weaviate.io/blog/what-are-agentic-workflows) (Weaviate)

## Scaling and Emergence

### Scaling Laws
<!-- index: Scaling Laws | Performance improves predictably with model size, dataset size, and compute – Chinchilla: ~20 tokens per parameter -->

Empirical relationships showing that model performance improves in predictable power-law fashion as model size (parameters), dataset size, and compute budget scale up. The Kaplan et al. (2020) scaling laws were succeeded by Chinchilla scaling, which suggested approximately 20 tokens of training data per parameter for compute-optimal training.

**Sources:**
- ["Training Compute-Optimal Large Language Models"](https://arxiv.org/abs/2203.15556) (Hoffmann et al., 2022 – Chinchilla paper)
- ["Scaling Laws and Emergent Abilities in LLMs"](https://medium.com/@lmpo/scaling-laws-and-emergent-abilities-in-llms-a02d6e98bb14) (Medium)

### The Bitter Lesson
<!-- index: The Bitter Lesson | Sutton's 2019 essay – general methods that scale with compute (search, learning) beat hand-built human knowledge -->

A 2019 essay by reinforcement learning pioneer Rich Sutton arguing that "general methods that leverage computation are ultimately the most effective, and by a large margin." Sutton cites chess, Go, speech recognition, and computer vision, where encoding human expertise helped in the short term but plateaued, then lost to search and learning methods that scaled with cheaper compute. The lesson is "bitter" because it is a "success over a favored, human-centric approach." The term is now shorthand for betting on scale over hand-engineered structure, and is often invoked in debates over scaling LLMs and over how much scaffolding to build around them.

**Sources:**
- ["The Bitter Lesson"](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) (Rich Sutton)

### Emergent Abilities
<!-- index: Emergent Abilities | Capabilities appearing unpredictably above a scale threshold – e.g., three-digit addition; sudden onset disputed -->

Capabilities that appear suddenly and unpredictably as models scale, where tasks impossible at smaller parameter counts become achievable past a certain threshold. Three-digit addition is one example, where LLMs could not perform reliably until reaching a certain scale, at which point performance jumped sharply. Some researchers dispute that LLMs exhibit truly sudden changes, arguing that emergent abilities can appear only under specific metrics.

**Sources:**
- ["Week 7: Scaling Laws and Emergent Abilities"](https://medium.com/@kimminwoo190/large-language-models-exhibit-predictable-performance-improvements-as-they-scale-yet-they-also-2c7987990678) (Medium)
- ["Emergent Abilities in Large Language Models"](https://cset.georgetown.edu/article/emergent-abilities-in-large-language-models-an-explainer/) (CSET)

### Artificial General Intelligence (AGI)
<!-- index: Artificial General Intelligence (AGI) | Flexible general intelligence at or beyond human capability – whether scaling alone achieves it is debated -->

A loosely defined term for AI with flexible, general intelligence comparable to or beyond human intelligence. Gary Marcus defined AGI as "shorthand for any intelligence that is flexible and general, with resourcefulness and reliability comparable to (or beyond) human intelligence." Whether scaling LLMs alone is a viable path to AGI is hotly debated, and benchmarks like ARC-AGI by François Chollet are designed to test flexible reasoning beyond training distribution.

**Sources:**
- ["What is Artificial General Intelligence?"](https://www.ibm.com/think/topics/artificial-general-intelligence) (IBM)

> **Discussion: AI 2027 and the AGI timeline as a planning input** The question of when AGI arrives is no longer abstract. The CEOs of OpenAI, Google DeepMind, and Anthropic have all publicly predicted that AGI will arrive within the next five years, and Sam Altman has said OpenAI is targeting "superintelligence in the true sense of the word." In April 2025, former OpenAI researcher Daniel Kokotajlo and collaborators published *AI 2027*, a detailed scenario forecast describing one plausible path from current models through autonomous AI systems capable of recursive self-improvement. The report presents two endings: a "race" scenario in which competitive pressure between US labs and between the US and China leads to catastrophic loss of human control, and a "slowdown" scenario in which coordinated action averts disaster. It was read by over a million people in its first weeks, including U.S. Vice President JD Vance, and has been adapted into tabletop wargames used by policymakers. The team's forecasts lengthened through 2025, informed in part by a METR study suggesting AI coding assistants slowed experienced programmers, and then shortened again in 2026, when METR said developers were likely more sped up than its earlier estimates showed. In the November 2026 update, Kokotajlo's median for a superhuman AI researcher was May 2027 and the other forecasters' medians ran from August to November 2027, all conditional on AI companies not slowing down. The team's follow-up, *AI 2040: Plan A* (July 2026), sets out a recommended policy path rather than a prediction.
>
> Whether or not any specific timeline holds, companies are making capital allocation decisions as if transformative AI is imminent. Combined 2026 capital expenditure from Microsoft, Alphabet, Amazon, Meta, and Oracle is projected at $660 to $725 billion, nearly double 2025 levels, with the majority directed at AI compute and data centers. Meta CEO Mark Zuckerberg framed the decision as a wager on AGI, telling analysts that aggressive front-loading prepares the company "for the most optimistic case" and that the downside is slowing builds later. UBS projects global AI capex of $1.3 trillion by 2030. The three leading labs have also published voluntary risk-mitigation frameworks tied to capability thresholds, which reflect internal acknowledgment that dangerously capable systems require operational controls today rather than at some future date. Anthropic's Responsible Scaling Policy (v3.0 in February 2026, v3.4 as of July 2026) defines AI Safety Levels modeled on US biosafety standards and was triggered to ASL-3 in May 2025 over chemical and biological misuse risks. OpenAI's Preparedness Framework (updated April 2025) tracks frontier capabilities by risk tier, and Google DeepMind operates a Frontier Safety Framework with an internal AGI Safety Council.
>
> For a CAIO, the practical implication is that AGI timelines are an input to vendor selection, contract length, and workforce planning even for those skeptical of the most aggressive forecasts. The base rate of frontier capability surprises has been high (chain-of-thought reasoning, multimodal models, agentic tool use, and dedicated reasoning models all arrived faster than mainstream expectations), and the asymmetry of being underprepared versus over-prepared favors taking the question seriously. The broader societal implications (cognitive labor displacement, concentration of capability among a small number of labs, US-China security dynamics, and the unsolved alignment problem) are now active topics in regulatory bodies including the EU AI Act, California SB 53, and the UK AI Security Institute, and they will continue to shape the contractual and compliance environment in which enterprise AI is deployed regardless of when (or whether) AGI in the strict sense actually arrives.
>
> **Sources:**
> - ["AI 2027"](https://ai-2027.com/) (AI Futures Project)
> - ["AI 2040: Plan A"](https://ai-2040.com/) (AI Futures Project)
> - ["Q3.5 Timelines Update: Looks Like the Intelligence Explosion Will Happen in 2027 After All"](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the) (AI Futures Project, November 2026)
> - ["We are Changing our Developer Productivity Experiment Design"](https://metr.org/blog/2026-02-24-uplift-update/) (METR, February 2026)
> - ["AI Futures Project"](https://en.wikipedia.org/wiki/AI_Futures_Project) (Wikipedia)
> - ["Daniel Kokotajlo on AI 2027"](https://80000hours.org/podcast/episodes/daniel-kokotajlo-ai-2027-updates-china-robot-economy/) (80,000 Hours)
> - ["AI Capex 2026"](https://futurumgroup.com/insights/ai-capex-2026-the-690b-infrastructure-sprint/) (Futurum)
> - ["Big Tech's AI Spending to Reach $725 Billion in 2026"](https://www.statista.com/chart/35046/capital-expenditure-of-meta-alphabet-amazon-and-microsoft/) (Statista)
> - ["AI spending boom accelerates"](https://techblog.comsoc.org/2025/11/01/ai-spending-boom-accelerates-big-tech-to-invest-invest-an-aggregate-of-400-billion-in-2025-more-in-2026/) (IEEE ComSoc Technology Blog)
> - ["Responsible Scaling Policy"](https://www.anthropic.com/responsible-scaling-policy) (Anthropic)
> - ["Responsible Scaling Policy Updates"](https://www.anthropic.com/rsp-updates) (Anthropic)
> - ["Anthropic Updates RSP"](https://opendatascience.com/anthropic-updates-responsible-scaling-policy-to-strengthen-ai-risk-governance/) (OpenDataScience)
> - ["We read every labs safety plan so you don't have to: 2025 edition"](https://forum.effectivealtruism.org/posts/fHWtYTyahQoSsfzke/we-read-every-labs-safety-plan-so-you-don-t-have-to-2025) (EA Forum)

### Artificial Superintelligence (ASI)
<!-- index: Artificial Superintelligence (ASI) | Theoretical AI surpassing human intelligence broadly – requires AGI as a prerequisite -->

A theoretical AI surpassing human intelligence broadly. AGI is a prerequisite for ASI, but superintelligence is not required for AGI. An AI with capabilities identical to an average person would qualify as AGI but not ASI.

**Sources:**
- ["What is Artificial General Intelligence?"](https://www.ibm.com/think/topics/artificial-general-intelligence) (IBM)

## Infrastructure

### Compute Providers

#### Hyperscaler
<!-- index: Hyperscaler | Global cloud providers (AWS, Azure, GCP) – GPU-dense AI clusters are slow and costly to provision -->

The global cloud providers (AWS, Microsoft Azure, and Google Cloud Platform) that deliver global scale and integrated services across compute, storage, and networking for many workloads. Hyperscalers handle traditional infrastructure modernization but face challenges providing rapid, cost-effective access to GPU-dense AI clusters. They are sometimes described as "CPU clouds" because their architecture is designed around general-purpose compute.

**Sources:**
- ["What Is Neocloud?"](https://www.cisco.com/site/us/en/learn/topics/computing/what-is-neocloud.html) (Cisco)
- ["What Is a Neocloud?"](https://blog.equinix.com/blog/2025/10/14/what-is-a-neocloud/) (Equinix)
- ["What defines neoclouds"](https://rcrtech.com/programs/rack-to-ran/neoclouds-hyperscalers/) (RCR Wireless)

#### Neocloud
<!-- index: Neocloud | GPU-optimized cloud emerged 2024–25 – 8-GPU DGX H100 ~$34/hr vs ~$98 hyperscaler (66% cheaper) -->

A newer category of cloud providers that emerged in late 2024 and gained traction in 2025, purpose-built for AI workloads with GPU infrastructure at lower cost than hyperscalers. Neoclouds offer GPU-as-a-Service, optimized storage, data pipelines, and inference with hourly pricing. Examples include CoreWeave, Crusoe, Lambda, Nebius, Nscale, and Vultr. Uptime Institute analysis found that renting an NVIDIA DGX H100 instance (eight GPUs) on demand cost an average of $98 per hour at a hyperscaler versus $34 at a neocloud, a 66% saving.

**Sources:**
- ["What Is a Neocloud?"](https://blog.equinix.com/blog/2025/10/14/what-is-a-neocloud/) (Equinix)
- ["Neoclouds vs. Hyperscalers"](https://www.datacenterknowledge.com/ai-data-centers/neoclouds-vs-hyperscalers-will-ai-s-specialized-clouds-prevail-) (Data Center Knowledge)
- ["Navigating AI Infrastructure"](https://stlpartners.com/articles/edge-computing/can-neoclouds-challenge-the-hyperscale-status-quo/) (STL Partners)

#### GPU-as-a-Service (GPUaaS)
<!-- index: GPU-as-a-Service (GPUaaS) | Rent GPU compute hourly – core neocloud offering with 130+ active providers as of 2025 -->

A cloud delivery model centered on renting GPU compute by the hour, the core offering of neocloud providers. As of 2025, more than 130 active GPUaaS companies have entered the market.

**Sources:**
- ["GPU as a Service"](https://stlpartners.com/articles/data-centres/gpu-as-a-service/) (STL Partners)

#### Bare-metal
<!-- index: Bare-metal | Direct physical hardware access without virtualization – avoids latency on compute and networking -->

A deployment model where customers get direct access to physical hardware rather than virtualized resources. Bare-metal orchestration avoids the measurable latency that virtualization adds to compute and networking tasks.

**Sources:**
- ["What are Neoclouds"](https://www.voltagepark.com/blog/neoclouds-the-next-generation-of-ai-infrastructure) (Voltage Park)

### Silicon

#### GPU (Graphics Processing Unit)
<!-- index: GPU (Graphics Processing Unit) | Dominant hardware for LLM training/inference – NVIDIA leads with Hopper, Blackwell, and Vera Rubin -->

Accelerators that have become the dominant hardware for training and inference of LLMs due to their efficiency in memory bandwidth utilization and parallel computation. NVIDIA GPUs (the Hopper, Blackwell, and Vera Rubin generations) currently lead the market for AI workloads.

**Sources:**
- ["NVIDIA AI Chip Market Share: Who Are the Next AI Chip Competitors?"](https://resources.altium.com/p/nvidia-holds-80-ai-chip-market-share-whos-next-ai-chip-supplier) (Altium)

#### TPU (Tensor Processing Unit)
<!-- index: TPU (Tensor Processing Unit) | Google's ML-specific custom accelerators – generations: v4, v5e, v5p, v6 (Trillium), v7 (Ironwood), 8t/8i (2026) -->

Google's custom-built accelerators designed specifically for machine learning workloads. Generations include TPU v4, v5e and v5p, the v6 generation marketed as Trillium, and the seventh-generation Ironwood, generally available since November 2025. The eighth generation, announced at Google Cloud Next 2026, splits into TPU 8t for training and TPU 8i for inference.

**Sources:**
- ["Introducing Trillium, sixth-generation TPUs"](https://cloud.google.com/blog/products/compute/introducing-trillium-6th-gen-tpus) (Google Cloud)
- ["Ironwood TPUs and new Axion-based VMs for your AI workloads"](https://cloud.google.com/blog/products/compute/ironwood-tpus-and-new-axion-based-vms-for-your-ai-workloads) (Google Cloud)

#### NVIDIA Blackwell
<!-- index: NVIDIA Blackwell | 2024 GPU arch with 208B transistors and FP4 precision – B100/B200/GB200 dominant in 2026 -->

NVIDIA's GPU architecture introduced in 2024 and manufactured on a custom TSMC 4NP process with 208 billion transistors per GPU, spread across two linked dies. The Blackwell family includes the B100, B200, and GB200 – the last fusing two Blackwell GPUs with a Grace CPU via NVLink-C2C to form the Grace-Blackwell Superchip. The flagship rack-scale system, the GB200 NVL72, pairs 36 Grace CPUs with 72 Blackwell GPUs in a single 72-GPU NVLink domain. Blackwell added a second-generation Transformer Engine with FP4 precision and fifth-generation NVLink, and it entered 2026 as the dominant architecture for both AI training and inference at hyperscale. Its successor, Vera Rubin, entered full production in 2026 and began shipping in Q3 2026 per NVIDIA guidance.

**Sources:**
- ["Blackwell Architecture"](https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/) (NVIDIA)
- ["NVIDIA Blackwell Platform"](https://blogs.nvidia.com/blog/blackwell-platform/) (NVIDIA)
- ["NVIDIA Vera Rubin Ramps Into Full Production to Power Agentic AI Factories Worldwide"](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Vera-Rubin-Ramps-Into-Full-Production-to-Power-Agentic-AI-Factories-Worldwide/default.aspx) (NVIDIA)

#### NVIDIA Hopper
<!-- index: NVIDIA Hopper | 2022 GPU (H100, H200) with Transformer Engine (FP8/FP16) and 4th-gen NVLink 900 GB/s – workhorse through 2024 -->

NVIDIA's GPU architecture introduced in 2022, built on TSMC's 4N process with over 80 billion transistors. The two production chips are the H100 and the H200, which carries 141 GB of HBM3e memory. Hopper introduced the Transformer Engine – applying mixed FP8 and FP16 precision to accelerate large language model training and inference – along with second-generation Multi-Instance GPU (MIG) that supports up to seven securely isolated GPU instances per card. Fourth-generation NVLink provides 900 GB/s bidirectional bandwidth. The H100 was the workhorse of hyperscale AI clusters through 2023 and 2024 before Blackwell deployments scaled up.

**Sources:**
- ["Hopper Architecture"](https://www.nvidia.com/en-us/data-center/technologies/hopper-architecture/) (NVIDIA)

#### NVIDIA Grace and Grace-Blackwell Superchip
<!-- index: NVIDIA Grace and Grace-Blackwell Superchip | Grace Arm CPU paired with GPU via coherent NVLink-C2C – GH200 + Hopper, GB200 + two Blackwell GPUs -->

Grace is NVIDIA's datacenter CPU built on Arm Neoverse V2 cores – the Grace CPU Superchip integrates 144 of them with LPDDR5X memory via a proprietary Scalable Coherency Fabric. The "Superchip" designation describes packaging that fuses a Grace CPU with GPU dies over a coherent NVLink-C2C die-to-die interconnect, eliminating PCIe bottlenecks. The GH200 pairs Grace with a Hopper GPU and the GB200 pairs it with two Blackwell GPUs. Grace is sold mostly as the CPU half of these converged systems, targeting rack-scale AI training and HPC though standalone deployments exist, starting with a large Grace-only rollout at Meta announced in 2026.

**Sources:**
- ["Grace CPU"](https://www.nvidia.com/en-us/data-center/grace-cpu/) (NVIDIA)

#### AMD Instinct MI300 Series
<!-- index: AMD Instinct MI300 Series | 3D chiplet design stacking compute dies on I/O dies, HBM alongside – MI325X has 256 GB HBM3E, deployed at scale by Azure and Meta -->

AMD's answer to NVIDIA's H100/H200 and B200, built using a 3D chiplet design that stacks compute dies on top of I/O dies, with HBM memory stacks alongside in the same package. The MI300X ships with 192 GB of HBM3, and the MI325X extends that to 256 GB of HBM3E – offering substantially more on-package memory than contemporary NVIDIA options. A follow-on MI355X targeting Blackwell launched in 2025. Microsoft Azure and Meta have deployed the MI300X at scale. AMD's next generation, the MI450 series in the Helios rack-scale system, began running customer workloads in the second half of 2026 at Anthropic, Meta, Microsoft, OpenAI, and Oracle. OpenAI's partnership with AMD, announced in October 2025, covers up to 6 GW.

**Sources:**
- ["Instinct MI300 Series"](https://www.amd.com/en/products/accelerators/instinct/mi300.html) (AMD)
- ["AMD Reports Third Quarter 2026 Financial Results"](https://ir.amd.com/news-events/press-releases/detail/1303/amd-reports-third-quarter-2026-financial-results) (AMD)
- ["OpenAI to deploy AMD Helios rack-scale system as first part of up to 6GW partnership"](https://www.datacenterdynamics.com/en/news/openai-to-deploy-amd-helios-rackscale-system-as-first-part-of-up-to-6gw-partnership/) (DCD)

#### AWS Trainium and Inferentia
<!-- index: AWS Trainium and Inferentia | Amazon AI chips: Trainium2/3 for training, Inferentia2 for inference – Anthropic Project Rainier uses Trainium2 -->

Amazon's family of custom AI accelerators developed by Annapurna Labs: Trainium, Trainium2, and Trainium3 for model training, Inferentia and Inferentia2 for inference. All generations are programmed through the AWS Neuron SDK, which integrates with PyTorch, JAX, and Hugging Face without requiring code rewrites. Trn2 UltraServers connect up to 64 Trainium2 chips via NeuronLink, AWS's proprietary chip-to-chip fabric. Trn3 UltraServers, generally available since December 2025 on a 3 nm process, connect up to 144 Trainium3 chips. Anthropic is a named customer, with the Trainium2-based Project Rainier cluster – built for Anthropic's training workloads – one of the largest AI compute clusters in the world by Anthropic's account.

**Sources:**
- ["AWS Trainium"](https://aws.amazon.com/ai/machine-learning/trainium/) (AWS)
- ["Anthropic and Amazon: Expanded Partnership"](https://www.anthropic.com/news/anthropic-amazon) (Anthropic)
- ["Amazon EC2 Trn3 UltraServers"](https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers/) (AWS)

#### Hyperscaler Custom Silicon
<!-- index: Hyperscaler Custom Silicon | In-house AI accelerators to cut NVIDIA dependence – examples: Microsoft Maia 200, Meta MTIA, OpenAI/Broadcom Jalapeño -->

In-house AI accelerators built by hyperscalers and large model labs to reduce dependence on NVIDIA's pricing, supply constraints, and product roadmap. Microsoft's Azure Maia 100 targets AI training and inference for internal workloads including OpenAI models, Bing, and GitHub Copilot, alongside the Cobalt 100 Arm-based CPU for general compute, and its successor Maia 200, an inference-focused 3 nm accelerator, launched in January 2026. Meta's MTIA line began with ranking and recommendation workloads, which MTIA 300 now trains in production, while the MTIA 400, 450, and 500 are aimed mainly at generative-AI inference into 2027. OpenAI unveiled Jalapeño, an LLM inference chip built with Broadcom, in June 2026. The economic logic is consistent: at sufficient owned volume, custom silicon lowers per-token cost even after amortizing NRE.

**Sources:**
- ["Microsoft Ignite 2023: AI transformation and the technology driving change"](https://blogs.microsoft.com/blog/2023/11/15/microsoft-ignite-2023-ai-transformation-and-the-technology-driving-change/) (Microsoft)
- ["Next Generation Meta Training and Inference Accelerator"](https://ai.meta.com/blog/next-generation-meta-training-inference-accelerator-AI-MTIA/) (Meta AI Blog)
- ["Expanding Meta's Custom Silicon to Power Our AI Workloads"](https://about.fb.com/news/2026/03/expanding-metas-custom-silicon/) (Meta)
- ["OpenAI and Broadcom unveil LLM-optimized inference chip"](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) (OpenAI)
- ["Microsoft unveils latest AI chip to reduce reliance on Nvidia"](https://www.bloomberg.com/news/articles/2026-01-26/microsoft-unveils-latest-ai-chip-to-reduce-reliance-on-nvidia) (Bloomberg)

#### Cerebras WSE (Wafer-Scale Engine)
<!-- index: Cerebras WSE (Wafer-Scale Engine) | Single-wafer processor with ~4T transistors and 900k cores – eliminates inter-chip communication bottleneck -->

A processor that occupies an entire silicon wafer rather than a single die cut from it. The WSE-3 (2024) integrates approximately 4 trillion transistors and 900,000 AI-optimized cores on a single 46,225 mm² chip, eliminating the inter-chip communication that becomes a bottleneck when distributing a model across many GPUs. Models small enough to fit on-wafer run without any network fabric overhead. The CS-3 system packages the WSE-3 with on-wafer SRAM and connects to an external MemoryX unit for weight storage when model parameters exceed on-chip capacity. Cerebras targets high-throughput inference and select training workloads where low latency matters more than raw throughput per dollar. Cerebras went public on Nasdaq in May 2026 and holds a multi-year 750 MW inference-capacity agreement with OpenAI.

**Sources:**
- ["Wafer-Scale Engine"](https://www.cerebras.ai/chip) (Cerebras)
- ["Cerebras debuts on Nasdaq at $350 a share as company's market cap hits $95bn"](https://www.datacenterdynamics.com/en/news/cerebras-debuts-on-nasdaq-at-350-a-share-as-companys-market-cap-hits-95bn/) (DCD)

#### Groq LPU
<!-- index: Groq LPU | Language Processing Unit for low-latency inference – compiler-controlled scheduling, 80+ TB/s on-chip bandwidth – licensed by NVIDIA Dec 2025 -->

The Language Processing Unit is a deterministic, software-scheduled accelerator designed for low-latency token generation rather than high-throughput batch processing. Where GPUs use a hub-and-spoke model that shuttles data between separate compute and memory units – creating scheduling unpredictability – the LPU integrates memory and compute on the same chip and uses a compiler-controlled "assembly line" model in which every instruction's source, operation, and destination are determined at compile time. This design removes runtime memory-hierarchy unpredictability and enables memory bandwidth exceeding 80 TB/s on-chip. Groq sells inference capacity through its GroqCloud API. In December 2025 NVIDIA struck a roughly $20 billion non-exclusive licensing deal for Groq's inference technology and hired its founder and senior team, and at GTC 2026 NVIDIA unveiled the Groq 3 LPU. See also the Groq company entry under "Developer Platforms and Model Hosts."

**Sources:**
- ["The Groq LPU Explained"](https://groq.com/the-groq-lpu-explained/) (Groq)
- ["Nvidia's Groq deal: acquisition, acquihire, or creative licensing deal?"](https://www.constellationr.com/insights/news/nvidias-groq-deal-acquisition-acquihire-or-creative-licensing-deal) (Constellation Research)

### Rack and Fabric

#### NVLink / NVSwitch
<!-- index: NVLink / NVSwitch | NVIDIA high-bandwidth intranode interconnects for GPU-to-GPU communication without rack hop penalties -->

NVIDIA's high-bandwidth intranode interconnects that allow GPUs in a cluster to communicate without the hop penalties of traditional split-rack setups.

**Sources:**
- ["What are Neoclouds"](https://www.voltagepark.com/blog/neoclouds-the-next-generation-of-ai-infrastructure) (Voltage Park)

#### High-Bandwidth Memory (HBM)
<!-- index: High-Bandwidth Memory (HBM) | Stacked on-package memory determining model state capacity on AI accelerators – bandwidth is primary inference bottleneck -->

The memory technology used on modern AI accelerators that determines how much model state can be held next to the processor. HBM stacks DRAM dies vertically and sits in the same package as the GPU, not on the chip itself. When HBM becomes the bottleneck, systems must reduce batch size, shorten context, or accept higher latency.

**Sources:**
- ["High Bandwidth Memory"](https://en.wikipedia.org/wiki/High_Bandwidth_Memory) (Wikipedia)

#### Rack-Scale System (NVL72)
<!-- index: Rack-Scale System (NVL72) | Single liquid-cooled rack as one logical accelerator: 72 Blackwell GPUs, 36 Grace CPUs, 1.8 TB/s per GPU, ~120 kW -->

A single liquid-cooled rack treated as one logical accelerator rather than as a collection of independent servers. NVIDIA's GB200 NVL72 packages 72 Blackwell GPUs and 36 Grace CPUs connected by a fifth-generation NVLink Switch fabric, exposing one unified 1.8 TB/s-per-GPU compute domain to the workload. The rack draws roughly 120 kW and ships as the new unit of AI capacity – customers buy racks, not individual GPUs – requiring datacenter infrastructure that can deliver that power density and remove the heat with direct-to-chip liquid cooling.

**Sources:**
- ["GB200 NVL72"](https://www.nvidia.com/en-us/data-center/gb200-nvl72/) (NVIDIA)
- ["How Nvidia Blackwell Systems Attack 1 Trillion Parameter AI Models"](https://www.nextplatform.com/2024/03/19/how-nvidia-blackwell-systems-attack-1-trillion-parameter-ai-models/) (The Next Platform)
- ["GB200 Hardware Architecture – Component Supply Chain & BOM"](https://newsletter.semianalysis.com/p/gb200-hardware-architecture-and-component) (SemiAnalysis)

#### AI Fabric (InfiniBand, RoCE, Ultra Ethernet)
<!-- index: AI Fabric (InfiniBand, RoCE, Ultra Ethernet) | East-west GPU interconnect in training clusters – InfiniBand long the default, Ethernet (RoCE, Ultra Ethernet) now ahead -->

The east-west network connecting GPU nodes inside a training cluster. NVIDIA Quantum InfiniBand is the historical default for the largest training jobs: it is RDMA-native, proprietary, and ships with in-network computing that offloads collective operations. RoCE (RDMA over Converged Ethernet) runs RDMA semantics over standard Ethernet hardware and is the choice of Meta and Microsoft Azure, which prefer Ethernet's open supply chain despite added tuning complexity. The Ultra Ethernet Consortium – a Linux Foundation effort backed by AMD, Broadcom, Cisco, Meta, Microsoft, Oracle, and others – publishes an open standard to give Ethernet feature parity with InfiniBand for AI workloads, with version 1.0 released in June 2025 and 1.1 in October 2026. Analyst firm Dell'Oro reports that Ethernet more than doubled InfiniBand in AI scale-out networks in 2025.

**Sources:**
- ["NVIDIA Networking"](https://www.nvidia.com/en-us/networking/) (NVIDIA)
- ["Ultra Ethernet Consortium"](https://ultraethernet.org/) (Ultra Ethernet Consortium)
- ["Ultra Ethernet 1.1 spec adds scale-up support"](https://www.networkworld.com/article/4235340/) (Network World)
- ["Ethernet More Than Doubles Size of InfiniBand"](https://www.delloro.com/newsroom/ethernet-more-than-doubles-size-of-infiniband-as-the-leading-fabric-for-ai-scale-out-networks-in-2025/) (Dell'Oro Group)
- ["Meta Platforms Is Determined To Make Ethernet Work For AI"](https://www.nextplatform.com/2023/09/26/meta-platforms-is-determined-to-make-ethernet-work-for-ai/) (The Next Platform)

### Power and Cooling

#### Liquid Cooling
<!-- index: Liquid Cooling | Mandatory at current AI accelerator densities – variants: direct-to-chip (dominant), rear-door, immersion -->

Cooling that uses water or dielectric fluid rather than air to remove heat from servers – mandatory at the rack densities current AI accelerators require. Three variants see production use: direct-to-chip (DTC), where cold plates sit on the hot components and coolant carries heat to a facility water loop, is the dominant choice for NVL72-class systems; rear-door heat exchangers (RDHx) bolt onto existing racks as a retrofit path and use a heat-exchanger door to absorb exhaust air; and immersion, where servers are submerged in dielectric fluid, which operates at scale at select neoclouds but remains niche due to infrastructure and servicing complexity.

**Sources:**
- ["Direct-to-Chip Liquid Cooling: Optimizing Data Center Efficiency"](https://www.datacenterknowledge.com/cooling/direct-to-chip-liquid-cooling-optimizing-data-center-efficiency) (Data Center Knowledge)
- ["Liquid cooling in the generative AI era"](https://www.datacenterdynamics.com/en/analysis/liquid-cooling-in-the-generative-ai-era/) (Data Center Dynamics)

#### PUE (Power Usage Effectiveness)
<!-- index: PUE (Power Usage Effectiveness) | Total facility power ÷ IT load; 1.0 = zero overhead – hyperscalers target ~1.1 vs. global average 1.52 (2026) -->

Total facility power divided by IT load power – the industry's standard datacenter efficiency metric since The Green Grid formalized it in 2007 (later codified as ISO/IEC 30134-2). A PUE of 1.0 means zero overhead from cooling, lighting, and power conversion. Hyperscalers target around 1.1, and some large purpose-built facilities get close. The global industry average sat in the 1.55–1.59 band for several years from roughly 2020 and reached 1.52 in Uptime Institute's 2026 survey, held up by older legacy facilities that skew the aggregate. PUE is also a partial measure: a perfectly efficient facility earning a 1.0 could still be running idle GPUs, because PUE measures overhead losses, not whether the IT load is doing useful work.

**Sources:**
- ["PUE: A Comprehensive Examination of the Metric"](https://www.thegreengrid.org/en/resources/library-and-tools/20-PUE:-A-Comprehensive-Examination-of-the-Metric) (The Green Grid)
- ["The growing PUE advantage of larger data centers"](https://intelligence.uptimeinstitute.com/resource/growing-pue-advantage-larger-data-centers) (Uptime Institute, 2026)
- ["Global PUEs – are they going anywhere?"](https://journal.uptimeinstitute.com/global-pues-are-they-going-anywhere/) (Uptime Institute)

#### Power Density (kW per Rack)
<!-- index: Power Density (kW per Rack) | Primary AI datacenter sizing unit – jumped from 5–15 kW (enterprise) to 120 kW (NVL72) -->

The measure of how much electrical power a rack consumes, now the primary unit by which AI datacenter capacity is sized. Conventional enterprise racks ran 5–15 kW; H100-class GPU racks land around 30–40 kW; a GB200 NVL72 rack draws roughly 120 kW. That threefold jump from one GPU generation to the next is driving the shift from air to liquid cooling and constraining site selection: most existing colocation halls cannot deliver the per-rack power or remove the per-rack heat that current AI accelerators demand, making power density a leading bottleneck for capacity expansion.

**Sources:**
- ["New Workloads, Cost Pressures Drive Up Data Center Power Densities"](https://www.datacenterknowledge.com/cooling/new-workloads-cost-pressures-drive-up-data-center-power-densities) (Data Center Knowledge)
- ["GB200 Hardware Architecture – Component Supply Chain & BOM"](https://newsletter.semianalysis.com/p/gb200-hardware-architecture-and-component) (SemiAnalysis)

### Datacenter Economics

#### EV-per-GW (Enterprise Value per Gigawatt)
<!-- index: EV-per-GW (Enterprise Value per Gigawatt) | Normalizes enterprise value against contracted power capacity – used for neoclouds, REITs, campus developers -->

A valuation shorthand used by equity analysts and private investors to normalize the enterprise value of AI infrastructure operators against contracted or built power capacity. Because power – not floor space, server count, or GPU inventory – is the binding constraint on AI revenue at scale, gigawatts of energized or pre-leased capacity serve as the most comparable unit across neoclouds (CoreWeave, Crusoe, Nebius), datacenter REITs (Equinix, Digital Realty), and greenfield campus developers. Analysts apply the same $/MW framing when evaluating colocation lease economics, and private-market buyers use it to benchmark acquisition bids against public comparables.

**Sources:**
- ["North America Data Center Trends H1 2024"](https://www.cbre.com/insights/reports/north-america-data-center-trends-h1-2024) (CBRE)
- ["The Great GPU Shortage – Rental Capacity – Launching our H100 1 Year Rental Price Index"](https://newsletter.semianalysis.com/p/the-great-gpu-shortage-rental-capacity) (SemiAnalysis)

#### Speed-to-Power (Time-to-Power)
<!-- index: Speed-to-Power (Time-to-Power) | Time from site signing to energization – 4–7 year delays in PJM/ERCOT/N. Virginia make it the primary constraint -->

The elapsed time between signing a datacenter site and getting utility power energized at the contracted capacity – measured in months or years, and by 2025 the dominant competitive variable in AI infrastructure buildout. Multi-year interconnection queues in PJM, ERCOT, and Northern Virginia routinely push new large-load projects four to seven years from groundbreaking to first energization, according to both CBRE market data and grid operator filings. Operators compete on transformer inventory, pre-secured substation rights, and existing brownfield sites that carry idle interconnection rights, because reactivating an existing grid connection can shave years off the critical path.

**Sources:**
- ["Texas Powers Past Virginia in Global Data Center Rankings"](https://www.datacenterknowledge.com/build-design/texas-powers-past-virginia-in-global-data-center-rankings) (Data Center Knowledge)
- ["North America Data Center Trends H1 2024"](https://www.cbre.com/insights/reports/north-america-data-center-trends-h1-2024) (CBRE)
- ["Interconnection Service Requests"](https://www.pjm.com/planning/service-requests) (PJM Interconnection)

#### Behind-the-Meter (BTM) Power
<!-- index: Behind-the-Meter (BTM) Power | On-site generation bypassing the public grid – gas turbines, solar-plus-battery, co-located nuclear -->

On-site or co-located generation connected directly to a datacenter load without flowing through the public utility grid. Used to bypass interconnection queues, escape stranded-grid bottlenecks, and lock in predictable power cost. Configurations include natural gas turbines, solar-plus-battery systems, and nuclear power purchase agreements with adjacent plants. The landmark example is the 2024 Talen Energy–Amazon deal to operate the Cumulus datacenter campus directly adjacent to the Susquehanna nuclear plant, though a June 2025 revision expanded it to 1.9 GW and moved it to a front-of-the-meter arrangement. Not every nuclear deal is behind the meter. Microsoft's 20-year PPA with Constellation Energy to restart Three Mile Island Unit 1 (renamed the Crane Clean Energy Center) delivers power through the grid. Multi-year utility queue delays have accelerated BTM adoption across the industry.

**Sources:**
- ["Texas Powers Past Virginia in Global Data Center Rankings"](https://www.datacenterknowledge.com/build-design/texas-powers-past-virginia-in-global-data-center-rankings) (Data Center Knowledge)
- ["Talen to sell Amazon 1.9 GW from Susquehanna nuclear plant"](https://www.utilitydive.com/news/talen-amazon-susquehanna-ppa-front-of-meter-ferc/750440/) (Utility Dive)
- ["Are AI Datacenters Increasing Electric Bills for American Households?"](https://newsletter.semianalysis.com/p/are-ai-datacenters-increasing-electric) (SemiAnalysis)

## Frameworks, Platforms, and Runtimes

Open-source frameworks, cloud platforms, gateways, and runtimes an AI professional is expected to recognize by name. Most are interoperable and appear together in production stacks.

### Orchestration Frameworks

**LangChain** An open-source orchestration framework, available in Python and JavaScript, for building applications and agents powered by LLMs. It provides a standard interface for chat models, embeddings, vector stores, and tools, along with prebuilt agent architectures so developers can chain LLM calls, retrievers, and external systems without writing the integration code themselves. It is the most widely adopted general-purpose LLM application framework, maintained by LangChain, Inc <!-- index: LangChain | Open-source Python/JS framework with interfaces for models, embeddings, vector stores, tools, and agents -->

**Sources:**
- ["What is LangChain?"](https://www.ibm.com/think/topics/langchain) (IBM)

**LangGraph** A lower-level agent orchestration framework and runtime from the LangChain team, designed for building stateful, long-running agents as explicit graphs of nodes and edges. It supports durable execution, streaming, persistence, human-in-the-loop checkpoints, and cyclical multi-agent control flow. Teams reach for LangGraph when they need fine-grained control over agent state and reliability beyond what a prebuilt ReAct loop provides <!-- index: LangGraph | Stateful long-running agents as explicit graphs – durable execution, streaming, and cyclical multi-agent flow -->

**Sources:**
- ["LangGraph overview"](https://docs.langchain.com/oss/python/langgraph/overview) (LangChain docs)

**LlamaIndex** An open-source Python framework focused on connecting LLMs to private and enterprise data, with broad capabilities for retrieval-augmented generation and agentic document processing. It provides data connectors, parsers, indexes, retrievers, query engines, and workflows tuned for ingestion and search use cases. Relative to LangChain, LlamaIndex is more opinionated and specialized for data-grounded applications. The TypeScript version was archived in April 2026, and the company's main focus has shifted to document parsing with LlamaParse <!-- index: LlamaIndex | Open-source Python framework connecting LLMs to private data via connectors, indexes, and retrievers for RAG -->

**Sources:**
- ["LlamaIndex is more than a RAG framework"](https://developers.llamaindex.ai/python/framework/) (LlamaIndex)

**Haystack** An open-source Python framework from the German company deepset for building search, retrieval-augmented generation, and agent applications. It uses a pipeline and component model that composes retrievers, rankers, document stores, generators, and tools into customizable workflows. Haystack is often chosen by teams whose primary requirement is retrieval over enterprise documents <!-- index: Haystack | Open-source Python framework by deepset composing retrievers, rankers, and document stores into RAG pipelines -->

**Sources:**
- ["Haystack NLP"](https://docs.haystack.deepset.ai/) (deepset)

**Semantic Kernel** Microsoft's open-source SDK for integrating LLMs into applications written in C#, Python, or Java. It is a middleware that orchestrates prompts, plugins, memory, planners, and agents, and it interoperates with OpenAI, Azure OpenAI, Hugging Face, and other model providers. Semantic Kernel remains active in its GitHub repository, but with the April 2026 GA of Microsoft Agent Framework, Microsoft positions Agent Framework as the recommended path for new agent development in the .NET and Azure ecosystem <!-- index: Semantic Kernel | Microsoft open-source SDK (C#/Python/Java) for prompts and agents – superseded by Microsoft Agent Framework 2026 -->

**Sources:**
- ["Semantic Kernel overview"](https://learn.microsoft.com/en-us/semantic-kernel/overview/) (Microsoft Learn)

**DSPy** An open-source framework from the Stanford NLP group for programming language models rather than hand-crafting prompts. Developers define inputs, outputs, and metrics declaratively using "signatures" and "modules," and a DSPy "optimizer" then compiles the program by automatically tuning instructions, few-shot examples, and prompt structures against the chosen metric <!-- index: DSPy | Stanford declarative LM framework – auto-tunes prompts, instructions, and few-shot examples against task metrics -->

**Sources:**
- [DSPy documentation](https://dspy.ai/)

**AutoGen** An open-source multi-agent framework originally developed by Microsoft Research that introduced patterns such as conversable agents, GroupChat, and event-driven agent runtimes. Microsoft archived the project in November 2026 and no longer provides fixes or support, with its capabilities consolidated into Microsoft Agent Framework <!-- index: AutoGen | Microsoft Research multi-agent framework – archived Nov 2026, consolidated into Microsoft Agent Framework -->

**Sources:**
- [microsoft/autogen](https://github.com/microsoft/autogen) (GitHub)

**Microsoft Agent Framework** Microsoft's open-source SDK and runtime for building single and multi-agent systems across .NET and Python, released as version 1.0 GA on April 3, 2026. It unifies the foundations of Semantic Kernel with the multi-agent orchestration patterns of AutoGen into one framework with stable APIs, long-term support, and native support for the Model Context Protocol (MCP) and Agent-to-Agent (A2A) protocol. Microsoft positions it as the successor path for new agent development in the .NET and Azure ecosystem <!-- index: Microsoft Agent Framework | Microsoft open-source SDK for single/multi-agent systems (.NET/Python), GA April 2026 – unifies SK and AutoGen -->

**Sources:**
- ["Microsoft Agent Framework Version 1.0"](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/) (Microsoft DevBlogs)

**Agent Development Kit (ADK)** Google's open-source (Apache 2.0) framework for building, evaluating, and deploying AI agents, with SDKs for Python, Java, Kotlin, Go, and TypeScript. It applies software-engineering abstractions – agent classes, tools, workflow agents for sequential, parallel, and loop control, a CLI, and a built-in evaluation harness – instead of relying on prompting alone, and supports MCP tools and the Agent-to-Agent (A2A) protocol. ADK is model-agnostic but tuned for Gemini, and deploys to Agent Runtime (formerly Vertex AI Agent Engine), Cloud Run, or GKE. ADK 2.0, announced at Google I/O on May 19, 2026, adds a graph-based execution engine that mixes deterministic nodes with LLM-driven steps, native human-in-the-loop checkpoints, and a Task API for coordinator-to-subagent delegation <!-- index: Agent Development Kit (ADK) | Google open-source agent framework (Python/Java/Kotlin/Go/TS) tuned for Gemini – ADK 2.0 graph workflows May 2026 -->

**Sources:**
- [Agent Development Kit documentation](https://adk.dev/) (Google)
- ["What's new with Agents: ADK, Agent Engine, and A2A Enhancements"](https://developers.googleblog.com/agents-adk-agent-engine-a2a-enhancements-google-io/) (Google Developers Blog)
- ["Google ADK 2.0 review"](https://chatforest.com/reviews/google-adk-2-agent-development-kit-review/) (ChatForest)

**CrewAI** An open-source Python framework for orchestrating role-playing, autonomous AI agents that collaborate as a "crew" to complete tasks. Developers define agents with specific roles, goals, and tools, then assemble them into crews that execute work through sequential, hierarchical, or event-driven flows <!-- index: CrewAI | Open-source Python framework orchestrating role-playing agents via sequential, hierarchical, or event-driven flows -->

**Sources:**
- [CrewAI documentation](https://docs.crewai.com/en/quickstart)

**Pydantic AI** A type-safe Python agent framework built by the team behind Pydantic, the validation library that underpins the OpenAI, Anthropic, Google, and LangChain SDKs. It treats LLM interactions as structured, validated function calls where outputs conform to Pydantic models, with direct support for dependency injection, tools, streaming, and multi-agent patterns <!-- index: Pydantic AI | Type-safe Python agent framework treating LLM calls as validated Pydantic functions – with dependency injection -->

**Sources:**
- [Pydantic AI documentation](https://ai.pydantic.dev/)

### Cloud AI Platforms

**Amazon Bedrock** AWS's fully managed, serverless service for building generative AI applications on top of foundation models from providers including Anthropic, Meta, Mistral AI, Cohere, AI21, Stability AI, OpenAI, DeepSeek, and Amazon itself, all behind a single API. Bedrock adds enterprise capabilities such as model evaluation, fine-tuning, Knowledge Bases for RAG, AgentCore for building agents (the older Bedrock Agents closed to new customers in July 2026), Guardrails for content safety, and integration with the rest of AWS <!-- index: Amazon Bedrock | AWS managed GenAI service – unified API across 8+ model providers with fine-tuning, RAG, agents, and guardrails -->

**Sources:**
- [AWS Bedrock documentation](https://docs.aws.amazon.com/bedrock/)

**Amazon SageMaker AI** AWS's broader, longer-established machine learning platform covering the full lifecycle of training, tuning, deploying, and monitoring custom ML and deep learning models, including foundation models brought to the platform through JumpStart and SageMaker HyperPod. Unlike Bedrock, which exposes managed foundation models behind a unified API, SageMaker gives direct control over compute, containers, distributed training, and inference endpoints. Many enterprise stacks use both. AWS renamed the service SageMaker AI in December 2024 and now uses plain "Amazon SageMaker" for a broader data and AI platform <!-- index: Amazon SageMaker AI | AWS ML platform for training, tuning, and deploying custom models – JumpStart exposes foundation models -->

**Sources:**
- ["Get started with NVIDIA NIM on Amazon SageMaker"](https://aws.amazon.com/blogs/machine-learning/get-started-with-nvidia-nim-inference-microservices-on-amazon-sagemaker/) (AWS blog)

**Azure OpenAI Service and Microsoft Foundry** Azure OpenAI Service provides enterprise-grade access to OpenAI's GPT, embedding, image, and multimodal models on Azure infrastructure. Microsoft Foundry (renamed from Azure AI Foundry in November 2025, formerly Azure AI Studio) is the broader unified platform-as-a-service for building, customizing, deploying, governing, and monitoring AI agents and applications, exposing a multi-vendor model catalog. Azure OpenAI is the starting point for direct API access to OpenAI models, while Foundry is recommended for multi-model development <!-- index: Azure OpenAI Service and Microsoft Foundry | Azure OpenAI: enterprise access to OpenAI models – Microsoft Foundry (ex-Azure AI Foundry): multi-vendor platform for building AI agents -->

**Sources:**
- ["Upgrade Azure OpenAI"](https://learn.microsoft.com/en-us/azure/foundry/how-to/upgrade-azure-openai) (Microsoft Learn)
- ["Foundry gets a new name, adds Anthropic models"](https://www.directionsonmicrosoft.com/reports/foundry-gets-new-name-anthropic-models/) (Directions on Microsoft)

**Gemini Enterprise Agent Platform (formerly Vertex AI)** Google Cloud's unified, fully managed platform for building, deploying, and scaling generative AI applications and traditional ML models, renamed from Vertex AI in April 2026 and shortened to "Gemini platform" in Google's current docs. Through its Model Garden, customers access over 200 models including Gemini, Imagen, Veo, Anthropic's Claude, and open-source models like Llama and Gemma, alongside MLOps tools <!-- index: Gemini Enterprise Agent Platform (formerly Vertex AI) | Google Cloud unified ML platform – Model Garden exposes 200+ models including Claude, Gemini, and Llama -->

**Sources:**
- ["Gemini Enterprise Agent Platform release notes"](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes) (Google Cloud)

**Google AI Studio** Google's free, browser-based workspace for prompting, prototyping, and obtaining API keys for the Gemini models through the Gemini Developer API. It is targeted at individual developers and rapid experimentation, with a lighter feature set than the Gemini Enterprise Agent Platform (formerly Vertex AI). A common pattern is to validate ideas in AI Studio and then migrate to that platform for production <!-- index: Google AI Studio | Free browser workspace for prototyping Gemini models – lightweight stepping stone to Google Cloud production -->

**NVIDIA NIM** A set of prebuilt, containerized inference microservices, part of NVIDIA AI Enterprise, for deploying optimized AI models on NVIDIA GPU infrastructure. Each NIM bundles a foundation model with an optimized inference engine, vLLM or SGLang for current LLM images, plus OpenAI-compatible APIs <!-- index: NVIDIA NIM | Prebuilt containerized inference microservices bundling models with optimized engines and OpenAI-compatible APIs -->

**Sources:**
- ["NIM Microservices"](https://docs.nvidia.com/nim/index.html) (NVIDIA)

**IBM watsonx** IBM's enterprise AI and data platform, introduced in 2023, consisting of watsonx.ai (a studio for foundation models including IBM's Granite family), watsonx.data (an open data lakehouse), and watsonx.governance (model risk and lifecycle governance). It is positioned for regulated industries that need to bring AI to private enterprise data with governance controls. Customer prompts and tuning data are not used to train IBM's base models <!-- index: IBM watsonx | Enterprise AI: watsonx.ai (models), .data (lakehouse), .governance (risk) – no customer data used in training -->

**Sources:**
- ["watsonx"](https://www.ibm.com/docs/en/watsonx/w-and-w/2.1.0?topic=overview-watsonx) (IBM)

**Databricks Mosaic AI** Databricks' suite for building, deploying, evaluating, and governing AI agent systems and ML models on the Databricks Data Intelligence Platform. Databricks has dropped the Mosaic AI name from several components, including AI Search (formerly Vector Search) and Model Training. Its Model Serving product provides a unified, OpenAI-compatible API for hosting Databricks-managed foundation models, fine-tuned variants, custom ML models, and external models from providers like OpenAI and Anthropic <!-- index: Databricks Mosaic AI | Databricks AI suite – Model Serving provides OpenAI-compatible API for internal and external models -->

**Sources:**
- ["Model Serving"](https://www.databricks.com/product/model-serving) (Databricks)

**Snowflake Cortex** A suite of AI features built into the Snowflake Data Cloud that lets analysts and developers invoke LLMs, search, and agentic workflows directly through SQL and Python on governed Snowflake data. AI SQL functions like AI_COMPLETE, AI_CLASSIFY, AI_EXTRACT, AI_EMBED, and AI_SUMMARIZE_AGG provide access to models from Anthropic, Meta, Mistral, OpenAI, and DeepSeek. Models run inside the Snowflake security perimeter <!-- index: Snowflake Cortex | AI in Snowflake Data Cloud – SQL/Python functions invoke LLMs from Anthropic, Meta, Mistral, OpenAI in-perimeter -->

**Sources:**
- ["Cortex AISQL"](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql) (Snowflake)

### Model Gateways and Routers

**LiteLLM** An open-source Python SDK and proxy server, maintained by BerriAI, that exposes more than 100 LLM provider APIs behind one OpenAI-compatible interface. Deployed as a self-hosted gateway, it adds centralized authentication with virtual API keys, per-team budgets and rate limits, cost tracking, logging, guardrails, load balancing, and automatic fallbacks <!-- index: LiteLLM | Open-source gateway for 100+ LLM providers via single OpenAI-compatible interface with rate limits and fallbacks -->

**Sources:**
- [LiteLLM documentation](https://docs.litellm.ai/)

**OpenRouter** A hosted model marketplace and routing service that provides one OpenAI-compatible API for accessing hundreds of frontier and open models from OpenAI, Anthropic, Google, Meta, Mistral, and others, with a unified billing relationship. Stripe agreed to acquire OpenRouter in August 2026 for a reported $7 billion or more, and press reports say the deal closed that November. Developers use it to experiment across models, hedge against provider outages, and avoid signing individual contracts with each model vendor <!-- index: OpenRouter | Hosted model marketplace with one OpenAI-compatible API spanning hundreds of models across major providers – Stripe acquisition announced Aug 2026 -->

**Sources:**
- [OpenRouter documentation](https://openrouter.ai/docs)
- ["Stripe reportedly acquiring AI gateway startup OpenRouter for over $7 billion"](https://betanews.com/article/stripe-reportedly-acquiring-ai-gateway-startup-openrouter-for-over-7-billion/) (BetaNews)

**Portkey** A commercial AI gateway and control plane for production LLM applications that adds observability, reliability, governance, and prompt management in front of model providers. It provides routing across more than 200 models, semantic caching, automatic retries and fallbacks, load balancing, virtual keys, budget controls, guardrails, and tracing. Palo Alto Networks completed its acquisition of Portkey in May 2026, folding it into the Prisma AIRS security platform <!-- index: Portkey | Production LLM gateway with observability, routing across 200+ models, caching, fallbacks, budgets, and guardrails – acquired by Palo Alto Networks 2026 -->

**Sources:**
- [Portkey documentation](https://portkey.ai/docs)
- ["Palo Alto Networks Completes Acquisition of Portkey to Secure AI Agents"](https://www.paloaltonetworks.com/company/press/2026/palo-alto-networks-completes-acquisition-of-portkey-to-secure-ai-agents) (Palo Alto Networks)

**Helicone** An open-source LLM observability and gateway platform that captures requests, responses, costs, latency, and traces for production AI applications through either a one-line proxy or asynchronous logging. It offers dashboards, prompt management, evaluation, caching, rate limiting, and user-level analytics across providers. Mintlify acquired Helicone in March 2026, and in December 2026 it changed hands again and became part of Experiential Labs <!-- index: Helicone | Open-source LLM observability gateway capturing requests, costs, and traces across providers with dashboards – part of Experiential Labs since Dec 2026 -->

**Sources:**
- [Helicone documentation](https://docs.helicone.ai/)
- ["Mintlify acquires open-source AI observability platform Helicone"](https://ai-startups.dealroom.co/news/feed/mintlify-acquires-open-source-ai-observability-platform-helicone) (Dealroom)
- ["Experiential Labs acquires LLM observability startup Helicone"](https://dealroom.co/news/179168-experiential-labs-acquires-llm-observability-startup-helicone/) (Dealroom)

### Observability and Evaluation

**LangSmith** The commercial observability, evaluation, and deployment platform from LangChain for AI agents and LLM applications. It captures traces of every model call, tool invocation, and agent step, supports offline and production evaluations with human and LLM-as-judge scoring, and manages prompts with version control <!-- index: LangSmith | LangChain's observability and eval platform – traces model calls and agent steps with offline evals -->

**Sources:**
- ["LangSmith"](https://docs.langchain.com/langsmith/home) (LangChain)

**Arize Phoenix** A source-available (Elastic License 2.0) observability and evaluation library for LLM applications and agents, developed by Arize AI, which Dynatrace acquired in October 2026. It provides OpenTelemetry-based tracing, evaluation harnesses, prompt management, and a self-hosted UI for inspecting traces and diagnosing quality regressions <!-- index: Arize Phoenix | Source-available LLM observability library with OpenTelemetry tracing and evaluation – Arize acquired by Dynatrace Oct 2026 -->

**Sources:**
- ["Phoenix documentation"](https://arize.com/docs/phoenix) (Arize)
- ["Dynatrace completes Arize acquisition to advance AI observability"](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) (Dynatrace)

**Weights & Biases Weave** The LLM-focused tracing and evaluation product from Weights & Biases, which CoreWeave acquired in May 2025 for about $1.7 billion. It captures structured traces of LLM and agent calls, supports systematic evaluations with custom scorers, and integrates with the broader W&B platform for experiment management <!-- index: Weights & Biases Weave | LLM tracing and evaluation from W&B with structured traces, custom evaluators, and integrated experiment management -->

**Sources:**
- ["Weave"](https://docs.wandb.ai/weave) (W&B)
- ["Weights & Biases"](https://www.coreweave.com/companies/weights-and-biases) (CoreWeave)

**Braintrust** A commercial evaluation and observability platform for shipping reliable LLM applications, with a focus on offline evaluations, datasets, and continuous improvement <!-- index: Braintrust | Commercial eval and observability platform focused on offline evaluations, datasets, and continuous improvement -->

**Sources:**
- [Braintrust documentation](https://www.braintrust.dev/docs)

**Artificial Analysis** An independent site that benchmarks models and API providers on intelligence (its composite Intelligence Index), output speed, latency, and price, plus crowd-voted image and video arenas. Widely cited as a neutral reference for which model is strongest, fastest, or cheapest. Its Optima product also lets teams build custom benchmarks from their own files and agent traces <!-- index: Artificial Analysis | Independent site benchmarking model intelligence, speed, and price across labs and API providers -->

**Sources:**
- [Artificial Analysis](https://artificialanalysis.ai/)

### Inference Serving and Runtime

**vLLM** An open-source, high-throughput inference and serving engine for LLMs, originally developed at UC Berkeley, that introduced the PagedAttention algorithm for GPU memory management. It supports continuous batching, tensor and pipeline parallelism, quantization, speculative decoding, and an OpenAI-compatible API, and has become a de facto standard runtime for self-hosting open-weight models <!-- index: vLLM | Open-source inference engine with PagedAttention, continuous batching, quantization, and OpenAI-compatible API -->

**Sources:**
- [vLLM documentation](https://docs.vllm.ai/en/latest/)

**TensorRT-LLM** NVIDIA's open-source library that compiles and optimizes LLMs for low-latency, high-throughput inference on NVIDIA GPUs using kernel fusion, FP8 and INT4 quantization, in-flight batching, and tensor parallelism <!-- index: TensorRT-LLM | NVIDIA library for low-latency GPU inference with FP8/INT4 quantization, in-flight batching, and tensor parallelism -->

**Sources:**
- [NVIDIA/TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM) (GitHub)

**Ollama** An open-source tool for running open-weight language models locally on macOS, Linux, and Windows with a single command-line interface and an OpenAI-compatible local API. It packages models such as Llama, Mistral, Gemma, Qwen, and Phi as pull-able artifacts with defaults for quantization and GPU acceleration <!-- index: Ollama | Open-source tool for running local LLMs on macOS/Linux/Windows via single CLI and OpenAI-compatible API -->

**Sources:**
- [Ollama.com](https://ollama.com/)

**Hugging Face Text Generation Inference (TGI)** Hugging Face's open-source serving runtime for LLMs. It supports continuous batching, tensor parallelism, quantization, streaming, and structured output. The repository was archived in 2026, and vLLM and SGLang are the usual replacements <!-- index: Hugging Face Text Generation Inference (TGI) | HF's former LLM serving runtime – archived 2026, replaced by vLLM and SGLang -->

**Sources:**
- ["Text Generation Inference"](https://huggingface.co/docs/text-generation-inference/index) (Hugging Face)

**NVIDIA Dynamo-Triton (formerly Triton Inference Server)** NVIDIA's open-source, general-purpose inference server for deploying ML and deep learning models from any major framework, including TensorRT, TensorRT-LLM, PyTorch, TensorFlow, ONNX, and Python backends. It is the serving layer underneath many NVIDIA-based inference stacks <!-- index: NVIDIA Dynamo-Triton (formerly Triton Inference Server) | Open-source inference server supporting TensorRT, PyTorch, TensorFlow, and ONNX backends -->

**Sources:**
- ["NVIDIA Dynamo-Triton"](https://developer.nvidia.com/dynamo-triton) (NVIDIA Developer)

### Developer Platforms and Model Hosts

**Hugging Face** The central community platform and company for open machine learning, best known for the Hugging Face Hub, which hosts more than two million models, hundreds of thousands of datasets, and interactive Spaces demos. It maintains core open-source libraries such as Transformers, Diffusers, Datasets, and Accelerate. NVIDIA agreed to acquire it for about $12.9B in September 2026, pending regulatory approval <!-- index: Hugging Face | Community hub for 2M+ models – maintains Transformers and Diffusers, NVIDIA acquisition pending since Sept 2026 -->

**Sources:**
- [Hugging Face Hub documentation](https://huggingface.co/docs/hub/index)
- ["NVIDIA to Acquire Hugging Face"](https://blogs.nvidia.com/blog/2026/09/03/nvidia-to-acquire-hugging-face/) (NVIDIA)

> **Mix-up: Open source vs. open weights vs. open model** Llama, DeepSeek, Qwen, and Mistral are routinely called "open source," but the Open Source Initiative's 2024 Open Source AI Definition (OSAID 1.0) is explicit that this label requires releasing the training code, sufficient information about the training data to enable a substantially equivalent reproduction, and the weights, all under terms allowing use, study, modification, and redistribution. By that standard, Meta's Llama is open-weights rather than open-source: the weights are downloadable under the Llama Community License (which imposes a 700-million-MAU threshold), and Meta has documented training token counts, data mix proportions, and filtering methods for Llama 3 and later in model cards and accompanying papers, but the underlying training data and full training pipeline have not been released. Allen Institute for AI's OLMo and EleutherAI's Pythia come closer to the OSI bar by also releasing training data and code. The distinction governs reproducibility, audit, EU AI Act exemptions, and the practical question of whether you can defend a claim of independent verification.

**Replicate** A commercial cloud platform for running open-source and custom ML models through a simple HTTP API, with pay-per-second GPU pricing and no infrastructure to manage. It hosts thousands of community-contributed models and lets developers package their own models as containers using its open-source Cog tool. Cloudflare acquired Replicate (announced November 2025), and it continues as a brand within Cloudflare's developer platform <!-- index: Replicate | Cloud platform for running ML models via HTTP with pay-per-second GPU pricing and Cog packaging – acquired by Cloudflare -->

**Sources:**
- [Replicate documentation](https://replicate.com/docs)
- ["Cloudflare to Acquire Replicate to Build the Most Seamless AI Cloud for Developers"](https://www.nasdaq.com/press-release/cloudflare-acquire-replicate-build-most-seamless-ai-cloud-developers-2025-11-17) (Cloudflare via Nasdaq)

**Together AI** A commercial inference, fine-tuning, and training platform that provides OpenAI-compatible APIs for hundreds of open-weight models including Llama, DeepSeek, Qwen, and Mistral. It is positioned as a cost-efficient alternative to closed-model APIs for teams standardizing on open models <!-- index: Together AI | Inference and fine-tuning platform with OpenAI-compatible APIs for hundreds of open models -->

**Sources:**
- [Together AI documentation](https://docs.together.ai/intro)

**Fireworks AI** A commercial inference platform focused on low-latency, high-throughput serving of open-weight and fine-tuned models behind an OpenAI-compatible API. It offers serverless inference, on-demand and dedicated deployments, fine-tuning, and function calling <!-- index: Fireworks AI | Low-latency serverless and dedicated inference platform with OpenAI-compatible API -->

**Sources:**
- [Fireworks AI documentation](https://docs.fireworks.ai/)

**Groq** A hardware and cloud inference company that designs the Language Processing Unit, a custom deterministic accelerator optimized for sequential token generation, and operates GroqCloud, which serves popular open-weight models at high tokens-per-second. Groq is known for low inference latency on models such as Qwen and OpenAI's gpt-oss. In December 2025 NVIDIA licensed Groq's technology and hired founder Jonathan Ross, while Groq continues as an independent company running GroqCloud, with Sachin Gupta named CEO in December 2026. It is unrelated to xAI's Grok chatbot despite the similar name <!-- index: Groq | Custom LPU inference hardware and GroqCloud serving open-weight models at high tokens-per-second – technology licensed to NVIDIA Dec 2025 -->

**Sources:**
- ["About Us"](https://groq.com/) (Groq)

## A Note on Sources

Citations point to industry references: model providers and labs (Anthropic, NVIDIA, IBM, Google Cloud, AWS, Microsoft, OpenAI), academic papers (arXiv preprints), reference encyclopedias (Wikipedia), regulatory and standards bodies (NIST, OWASP, Open Source Initiative), and technical publications (Hugging Face blog, NVIDIA Developer Blog, IBM Think, AWS What-Is series). For frontier or contested topics (test-time compute, neoclouds, MCP, emergent abilities, open-source AI definition), multiple sources are cited to triangulate.
