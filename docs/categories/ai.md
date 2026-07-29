# هوش مصنوعی

چت‌بات‌ها، مدل‌های تولیدی، پرامپت انجینیری، APIها، ابزارهای محلی و کدنویسی با AI.

<CategoryGrid :categories="subcategories" />

<script setup>
import CategoryGrid from '.vitepress/theme/components/CategoryGrid.vue'

const subcategories = [
  { slug: 'chatbots', name: 'چت‌بات‌ها و LLM', emoji: '💬', description: 'ChatGPT، Claude، Gemini، مدل‌های متن‌باز، کلاینت‌ها', count: 12, updated: '2024-12-01', color: '#3b82f6' },
  { slug: 'local-llm', name: 'اجرای محلی (Local LLM)', emoji: '🏠', description: 'Ollama، LM Studio، llama.cpp، KoboldCPP، Text-Generation-WebUI', count: 8, updated: '2024-11-28', color: '#10b981' },
  { slug: 'image-gen', name: 'تولید تصویر و ویدیو', emoji: '🎨', description: 'Stable Diffusion، Midjourney، DALL-E، Flux، ComfyUI، Automatic1111', count: 10, updated: '2024-12-05', color: '#f59e0b' },
  { slug: 'prompt-eng', name: 'پرامپت انجینیری', emoji: '📝', description: 'تکنیک‌ها، کتابخانه‌ها، فریم‌ورک‌ها، Chain-of-Thought', count: 6, updated: '2024-12-03', color: '#ef4444' },
  { slug: 'ai-apis', name: 'APIها و پلتفرم‌ها', emoji: '🔌', description: 'OpenAI، Anthropic، Together، Replicate، Groq، OpenRouter', count: 7, updated: '2024-11-30', color: '#8b5cf6' },
  { slug: 'ai-code', name: 'AI برای کدنویسی', emoji: '👨‍💻', description: 'Copilot، Cursor، Codeium، Continue، Aider، Tabnine، Sourcegraph', count: 8, updated: '2024-12-02', color: '#06b6d4' }
]
</script>

---

## 💬 چت‌بات‌ها و LLMها

<LinkGrid :links="chatbots" />

<script setup>
import LinkGrid from '.vitepress/theme/components/LinkGrid.vue'

const chatbots = [
  { title: 'ChatGPT', url: 'https://chat.openai.com', description: 'OpenAI، GPT-4o، GPT-4، DALL-E 3، Code Interpreter، Custom GPTs، Memory، Voice', category: 'Proprietary', tags: ['GPT-4o', 'DALL-E', 'Tools', 'Memory', 'Voice'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Claude', url: 'https://claude.ai', description: 'Anthropic، Claude 3.5 Sonnet/Opus/Haiku، 200K Context، Artifacts، Projects، Computer Use', category: 'Proprietary', tags: ['3.5 Sonnet', '200K', 'Artifacts', 'Projects'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Gemini', url: 'https://gemini.google.com', description: 'Google، 1.5 Pro/Flash، 2M Context، Imagen 3، Deep Research، NotebookLM', category: 'Proprietary', tags: ['1.5 Pro', '2M Context', 'Imagen', 'NotebookLM'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Perplexity', url: 'https://perplexity.ai', description: 'AI Search Engine، Copilot، Pro Search، Citations، File Upload، API', category: 'Search', tags: ['Search', 'Citations', 'Pro', 'API'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Poe', url: 'https://poe.com', description: 'Quora، Multiple Bots (GPT، Claude، Llama، ...)، Create Bot، Multi-bot Chat', category: 'Aggregator', tags: ['Multi-model', 'Create Bot', 'API'], pricing: 'فریمیوم', status: 'active' },
  { title: 'HuggingChat', url: 'https://huggingface.co/chat', description: 'Hugging Face، Open Source Models (Llama، Mixtral، Qwen، ...)، Tools، Assistants', category: 'Open Source', tags: ['Open Source', 'Tools', 'Assistants', 'Free'], pricing: 'رایگان', status: 'active' },
  { title: 'LibreChat', url: 'https://librechat.ai', description: 'Self-hosted، All Models (OpenAI، Anthropic، Ollama، ...)، Agents، Plugins، PWA', category: 'Self-hosted', tags: ['Self-hosted', 'All Models', 'Agents', 'AGPL'], status: 'active' },
  { title: 'Open WebUI', url: 'https://openwebui.com', description: 'Self-hosted، Ollama/LocalAI، RAG، Pipelines، Models Management، PWA', category: 'Self-hosted', tags: ['Ollama', 'RAG', 'Pipelines', 'MIT'], status: 'active' },
  { title: 'LM Studio', url: 'https://lmstudio.ai', description: 'Local LLM GUI، GGUF، Model Search، Server API، Chat، Documents (RAG)', category: 'Local', tags: ['GGUF', 'Local', 'RAG', 'API Server'], status: 'active' },
  { title: 'Jan', url: 'https://jan.ai', description: 'Local First، Open Source، Ollama Compatible، Extensions، Shortcuts', category: 'Local', tags: ['Open Source', 'Local', 'Extensions'], status: 'active' },
  { title: 'Oobabooga (Text-Gen-WebUI)', url: 'https://github.com/oobabooga/text-generation-webui', description: 'Gradio UI برای LLMها، Extensions، LoRA، Quantization، Multiple Models', category: 'Local', tags: ['Gradio', 'LoRA', 'Quant', 'Extensions'], status: 'active' },
  { title: 'KoboldCPP', url: 'https://github.com/LostRuins/koboldcpp', description: 'GGUF Server، OpenAI API Compatible، CUDA/Metal/CPU، KoboldAI Client', category: 'Local', tags: ['GGUF', 'API', 'CUDA', 'Metal'], status: 'active' }
]
</script>

---

## 🏠 اجرای محلی (Local LLM)

| ابزار | نوع | فرمت‌ها | GPU | API | رابط کاربری |
|------|-----|---------|-----|-----|-------------|
| **Ollama** | CLI/Server | GGUF، Safetensors | CUDA/Metal/ROCm | OpenAI Compatible | CLI، REST |
| **LM Studio** | GUI + Server | GGUF | CUDA/Metal/CPU | OpenAI Compatible | GUI، Chat، RAG |
| **llama.cpp** | Core Library | GGUF | CUDA/Metal/CPU/Blas | Server (llama-server) | CLI |
| **KoboldCPP** | Server | GGUF | CUDA/Metal/CPU | OpenAI Compatible | Web، KoboldAI |
| **Text-Gen-WebUI** | WebUI | GGUF، GPTQ، AWQ، HF | CUDA/Metal/CPU | API Extensions | Gradio WebUI |
| **LM Studio** | GUI | GGUF | CUDA/Metal | OpenAI Compatible | GUI |
| **Jan** | GUI | GGUF، Safetensors | CUDA/Metal/CPU | OpenAI Compatible | GUI |
| **GPT4All** | GUI + CLI | GGUF | CPU/Metal/CUDA | OpenAI Compatible | GUI، CLI |
| **LocalAI** | Server | GGUF، GPTQ، ONNX، HF | CUDA/CPU | OpenAI Compatible | REST، WebUI |
| **vLLM** | Server | HF، GPTQ، AWQ | CUDA (PagedAttention) | OpenAI Compatible | REST |

---

## 🎨 تولید تصویر و ویدیو

<LinkGrid :links="imageGen" />

<script setup>
const imageGen = [
  { title: 'Stable Diffusion WebUI (A1111)', url: 'https://github.com/AUTOMATIC1111/stable-diffusion-webui', description: 'Complete WebUI، Extensions، ControlNet، LoRA، Scripts، API', category: 'Local', tags: ['WebUI', 'ControlNet', 'LoRA', 'Extensions', 'API'], status: 'active' },
  { title: 'ComfyUI', url: 'https://github.com/comfyanonymous/ComfyUI', description: 'Node-based، Powerful، Fast، Custom Workflows، API، ComfyUI-Manager', category: 'Local', tags: ['Nodes', 'Workflows', 'Fast', 'API', 'Manager'], status: 'active' },
  { title: 'Fooocus', url: 'https://github.com/lllyasviel/Fooocus', description: 'Midjourney-like، Simple، Offline، SDXL، Refiner، Inpaint/Outpaint', category: 'Local', tags: ['Simple', 'SDXL', 'Midjourney-style', 'Offline'], status: 'active' },
  { title: 'Midjourney', url: 'https://midjourney.com', description: 'Discord/Web، High Quality، Artistic، --v 6، --style، --cref، --sref', category: 'Cloud', tags: ['Artistic', 'Discord', 'v6', 'Style Ref'], pricing: 'پریمیوم', status: 'active' },
  { title: 'DALL-E 3', url: 'https://openai.com/dall-e-3', description: 'ChatGPT Integration، Natural Language، High Quality، Safety', category: 'Cloud', tags: ['ChatGPT', 'Natural Lang', 'Safety'], pricing: 'پریمیوم', status: 'active' },
  { title: 'Flux (Black Forest Labs)', url: 'https://blackforestlabs.ai', description: 'Flux.1 [Pro/Dev/Schnell]، 12B Params، Text Rendering، Complex Prompts', category: 'Model', tags: ['12B', 'Text Render', 'Pro/Dev/Schnell'], status: 'active' },
  { title: 'Ideogram', url: 'https://ideogram.ai', description: 'Text Rendering برتر، Typography، Logo، Poster، Free Tier', category: 'Cloud', tags: ['Text', 'Typography', 'Logo', 'Free Tier'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Leonardo.AI', url: 'https://leonardo.ai', description: 'Game Assets، Models، Training، Canvas، Texture، API، Free Daily', category: 'Cloud', tags: ['Game Assets', 'Training', 'Canvas', 'Free'], pricing: 'فریمیوم', status: 'active' },
  { title: 'Runway Gen-3 / Gen-2', url: 'https://runwayml.com', description: 'Video Generation، Text-to-Video، Image-to-Video، Motion Brush، Director Mode', category: 'Video', tags: ['Video', 'Gen-3', 'Motion', 'Director'], pricing: 'پریمیوم', status: 'active' },
  { title: 'SVD / Stable Video Diffusion', url: 'https://github.com/Stability-AI/generative-models', description: 'Image-to-Video، Local، 14-25 Frames، ComfyUI/A1111 Support', category: 'Video', tags: ['Local', 'Img2Vid', '14-25f', 'ComfyUI'], status: 'active' }
]
</script>

---

## 📝 پرامپت انجینیری (Prompt Engineering)

| منبع | نوع | توضیح |
|------|-----|-------|
| **Prompt Engineering Guide (DAIR.AI)** | Guide | Comprehensive، Techniques، Papers، Applications |
| **Anthropic Prompt Library** | Library | Official Claude Prompts، System Prompts، Use Cases |
| **OpenAI Cookbook** | Examples | Recipes، Function Calling، Structured Outputs، RAG |
| **PromptingGuide.ai** | Guide | Techniques (CoT، ToT، ReAct، Self-Consistency، ...)، Models |
| **Learn Prompting** | Course | Free Course، Certifications، Advanced Techniques |
| **Awesome Prompt Engineering** | List | Curated Resources، Papers، Tools، Datasets |
| **PromptHub / PromptHero** | Marketplace | Search، Share، Sell Prompts، Images |
| **FlowGPT** | Community | Chat Prompts، Characters، Templates، Bounties |

### تکنیک‌های کلیدی

| تکنیک | توضیح | کاربرد |
|--------|--------|--------|
| **Zero-shot** | Direct instruction | Simple tasks |
| **Few-shot** | Examples در پرامپت | Pattern matching |
| **Chain-of-Thought (CoT)** | "Let's think step by step" | Reasoning، Math |
| **Tree-of-Thoughts (ToT)** | Multiple reasoning paths | Complex problems |
| **ReAct** | Reasoning + Acting (Tools) | Agents، Tool use |
| **Self-Consistency** | Multiple samples، Majority vote | Accuracy boost |
| **Prompt Chaining** | Multi-step، Output → Input | Complex workflows |
| **RAG (Retrieval-Augmented)** | Context + Query → Answer | Knowledge grounding |
| **System Prompts** | Persistent instructions | Persona، Rules، Format |
| **Structured Output** | JSON Schema، Pydantic، TypeScript | Parsing، Validation |

---

## 🔌 APIها و پلتفرم‌ها

<LinkGrid :links="aiApis" />

<script setup>
const aiApis = [
  { title: 'OpenAI API', url: 'https://platform.openai.com', description: 'GPT-4o، GPT-4، Embeddings، Fine-tuning، Assistants، Batch، Realtime', category: 'Provider', tags: ['GPT-4o', 'Embeddings', 'Fine-tune', 'Assistants'], status: 'active' },
  { title: 'Anthropic API', url: 'https://console.anthropic.com', description: 'Claude 3.5، Messages، Tools، Prompt Caching، Batch، Workbench', category: 'Provider', tags: ['Claude 3.5', 'Tools', 'Caching', 'Batch'], status: 'active' },
  { title: 'OpenRouter', url: 'https://openrouter.ai', description: 'Unified API برای ۲۰۰+ مدل (OpenSource/Proprietary)، Free Models، Fallback، Analytics', category: 'Aggregator', tags: ['200+ Models', 'Free', 'Fallback', 'Unified'], status: 'active' },
  { title: 'Together AI', url: 'https://api.together.xyz', description: 'Open Models (Llama، Mixtral، Qwen، ...)، Fine-tuning، Inference، GPU Clusters', category: 'Provider', tags: ['Open Models', 'Fine-tune', 'GPU', 'Fast'], status: 'active' },
  { title: 'Groq', url: 'https://console.groq.com', description: 'LPU Inference، Ultra-fast (Llama 3.1 70B @ 300+ tok/s)، Free Tier', category: 'Provider', tags: ['LPU', 'Fast', 'Free Tier', 'Llama'], status: 'active' },
  { title: 'Replicate', url: 'https://replicate.com', description: 'Run Models via API، ۱۰۰۰+ Model، Hardware، Cog، Training، Pay-per-second', category: 'Platform', tags: ['1000+ Models', 'Cog', 'Training', 'Pay-per-sec'], status: 'active' },
  { title: 'Hugging Face Inference', url: 'https://huggingface.co/inference-api', description: 'Serverless Inference، ۱۰۰K+ Model، Free Tier، Dedicated Endpoints، Pro', category: 'Platform', tags: ['100K+', 'Free', 'Dedicated', 'Pro'], status: 'active' },
  { title: 'Fireworks AI', url: 'https://fireworks.ai', description: 'Fast Inference، Function Calling، Fine-tuning، Compound AI، On-demand', category: 'Provider', tags: ['Fast', 'Function Calling', 'Fine-tune'], status: 'active' },
  { title: 'Cerebras', url: 'https://cerebras.ai', description: 'WSE-3، Ultra-fast Llama 3.1 70B/405B، 1000+ tok/s، Free Tier', category: 'Provider', tags: ['WSE-3', '1000+ tok/s', 'Free'], status: 'active' }
]
</script>

---

## 👨‍💻 AI برای کدنویسی

| ابزار | نوع | IDE | مدل‌ها | ویژگی | قیمت |
|------|-----|-----|--------|--------|------|
| **GitHub Copilot** | Extension | VS Code، JetBrains، Neovim، Xcode | GPT-4o، Claude 3.5 | Chat، Completion، PR Review، CLI | $10/mo (Free for students/OSS) |
| **Cursor** | IDE (VS Code Fork) | Built-in | GPT-4o، Claude 3.5، Custom | Composer، Chat، Edit، Apply، Rules، Docs | $20/mo (Free tier) |
| **Codeium** | Extension | VS Code، JetBrains، Vim، Emacs، ... | Proprietary، GPT-4o | Chat، Completion، Command، Free Individual | Free Individual |
| **Continue** | Extension | VS Code، JetBrains | Any (Ollama، OpenAI، Anthropic، ...) | Chat، Edit، Actions، Context، Custom Models | Open Source (Apache-2) |
| **Aider** | CLI | Terminal | GPT-4o، Claude 3.5، DeepSeek، Local | Git Integration، Multi-file، Voice، Architect | Open Source (MIT) |
| **Tabnine** | Extension | VS Code، JetBrains، ... | Proprietary، Custom | Completion، Chat، Private، On-prem | $12/mo (Free tier) |
| **Sourcegraph Cody** | Extension | VS Code، JetBrains، Web | GPT-4o، Claude 3.5، Local | Codebase Context، Chat، Commands، Autocomplete | Free / Pro |
| **Supermaven** | Extension | VS Code، JetBrains، Neovim | Proprietary (1M Context) | Fast Completion، Large Context، Chat | Free / Pro |
| **Windsurf (Codeium)** | IDE | VS Code Fork | Proprietary، GPT-4o | Cascade (Agent)، Chat، Completion | Free / Pro |
| **Amazon Q** | Extension | VS Code، JetBrains، CLI | Titan، Claude | Code Gen، Chat، Transform، Security Scan | Free / Pro |

<style module>
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem; }
th, td { padding: 0.75rem 1rem; text-align: right; border-bottom: 1px solid var(--vp-c-divider-light); }
th { background: var(--vp-c-bg-soft); font-weight: 600; color: var(--vp-c-text-1); }
td { color: var(--vp-c-text-2); }
tr:hover td { background: var(--vp-c-brand-soft); }
code { background: var(--vp-c-bg); padding: 0.125rem 0.375rem; border-radius: 4px; }
</style>