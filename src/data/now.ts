// What I'm working on now (featured on the home and Projects pages), and my skills.

export const current = {
  name: 'Railtracks',
  role: 'Founding engineer and maintainer',
  summary:
    'An open-source Python framework for building your own agents and agent harnesses. The tool-calling loop, tools and MCP servers, context, permission and budget controls, and a replayable record of every run are all plain Python objects you assemble yourself.',
  highlights: [
    'Designed and built the core developer-facing APIs for agent orchestration, tool use, RAG, multimodal inputs, reasoning outputs, and observability.',
    'Built the evaluation harnesses: task success, tool-use accuracy, token and inference cost, and reasoning behaviour, including LLM-as-a-judge pipelines.',
    'Run the open-source side: documentation and tutorials, PR reviews, CI/CD, releases, and the contributor community.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/RailtownAI/railtracks' },
    { label: 'Docs', href: 'https://docs.railtracks.org/' },
    { label: 'PyPI', href: 'https://pypi.org/project/railtracks/' },
  ],
  install: 'pip install railtracks',
  // Adapted from the Railtracks README.
  snippet: `import railtracks as rt

def get_weather(location: str) -> str:
    """Get the current weather for a location."""
    return f"It's sunny in {location}!"

WeatherAgent = rt.agent_node(
    "Weather Assistant",
    tool_nodes=[rt.function_node(get_weather)],
    llm=rt.llm.OpenAILLM("gpt-6-luna"),
)

flow = rt.Flow(
    name="Weather Flow",
    entry_point=WeatherAgent,
)
result = flow.invoke("Weather in Paris?")`,
};

export const skills = [
  {
    area: 'Agents and LLMs',
    items: [
      'Agent orchestration',
      'Multi-agent workflows',
      'Tool use',
      'RAG (PostgreSQL, ChromaDB, turbopuffer)',
      'LLM SDKs (OpenAI, Anthropic, Gemini)',
      'LiteLLM',
      'Azure AI Foundry',
    ],
  },
  {
    area: 'Evaluation and R&D',
    items: ['Model evaluation', 'LLM-as-a-judge', 'Fine-tuning', 'Reasoning behaviour', 'Literature review'],
  },
  {
    area: 'Machine learning',
    items: ['PyTorch', 'Hugging Face', 'Deep learning', 'Computer vision', 'Reinforcement learning', 'GANs'],
  },
  {
    area: 'Engineering',
    items: ['Python', 'C/C++', 'CUDA', 'Docker', 'Git', 'CI/CD and releases', 'AWS'],
  },
];
