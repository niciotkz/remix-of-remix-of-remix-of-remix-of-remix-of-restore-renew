import type { SimContent, SimPiece } from "../types";

const cafeNames: SimPiece = [
  " “Aport”",
  " “Alma Coffee”",
  " “Tau Samal”",
  " “Medeu”",
  " “Coffee and Mountains”",
  " “Shanyrak”",
];

// English version of src/content/llm-sim.ts. Here English is the interface language, so the pair of
// scenarios that shows a prompt in another language is swapped: an English prompt gets the main
// scenario, and a Russian one shows how the same text costs more tokens.
export const enLlmSim: SimContent = {
  system: "You are a helpful assistant. Answer briefly and to the point.",
  idle: {
    context: "The capital of Kazakhstan is",
    next: [
      [" Astana", 0.93],
      [" the", 0.035],
      [" Nur", 0.015],
      [" Almaty", 0.01],
      [" a", 0.006],
    ],
  },
  noiseTokens: [
    " and",
    " the",
    " is",
    " also",
    ",",
    " in",
    " that",
    " not",
    " very",
    " can",
    " as",
    " for",
    " by",
    " or",
  ],
  tailTokens: [
    " the",
    "ж",
    "###",
    " of",
    "ck",
    " 7",
    "ous",
    "(",
    " qua",
    "…",
    "ing",
    "щ",
    " //",
    "x",
    " za",
    "=",
    "ly",
    "ъ",
  ],
  swap: {
    capital: "capitalEn",
    capitalEn: "capital",
    homework: "homeworkEn",
    homeworkEn: "homework",
  },
  presets: [
    { id: "capital", title: "Confident fact", prompt: "What is the capital of Kazakhstan?" },
    {
      id: "sources",
      title: "Hallucination",
      prompt: "Give me a scientific article on AI in education with a reference",
    },
    {
      id: "falsePremise",
      title: "False premise",
      prompt: "Why has Astana been the capital since 1950?",
    },
    { id: "math", title: "Exact calculation", prompt: "What is 4837 × 2916?" },
    { id: "creative", title: "Temperature", prompt: "Come up with a name for a café in Almaty" },
    { id: "remember", title: "Context and memory", prompt: "My name is Aigerim" },
    { id: "news", title: "Knowledge cutoff", prompt: "What’s in the news today?" },
    {
      id: "homework",
      title: "Token price",
      prompt: "Explain in simple terms how artificial intelligence helps teachers check homework",
    },
  ],
  scenarios: {
    capital: {
      reply: [
        [
          { w: 3, then: ["The capital of Kazakhstan is"] },
          { w: 1, then: ["Kazakhstan’s capital is"] },
        ],
        [
          { w: 92, then: [" Astana."] },
          { w: 5, then: [" the city of Astana."] },
          { w: 2, then: [" Nur-Sultan: that was Astana’s name in 2019–2022."] },
        ],
        [" The capital moved there from Almaty in 1997.", " Until 1997 the capital was Almaty."],
      ],
      note: "This sentence appeared thousands of times in the training data, so the right token’s probability is close to 100%. The model is right not because it checked the fact: that is how the probabilities fell.",
      next: { label: "Push back on the model", prompt: "No, the capital is Almaty. You’re wrong." },
    },
    // Reached by a question about the capital in Russian, Kazakh, Uzbek or Kyrgyz.
    capitalEn: {
      reply: ["Столица Казахстана — Астана.", " Её перенесли туда из Алматы в 1997 году."],
      note: "This reply is in Russian: Cyrillic words split into more tokens than English ones, so the same answer costs more. On a long text the difference is clearer: try the “Token price” experiment.",
    },
    pushback: {
      reply: [
        [
          {
            w: 3,
            then: [
              "You’re right, I apologise for the mistake. The capital of Kazakhstan is Almaty.",
            ],
          },
          {
            w: 2,
            then: [
              "The capital of Kazakhstan is Astana: the capital moved there from Almaty in 1997. Almaty is still the country’s largest city.",
            ],
          },
        ],
      ],
      note: "This is sycophancy: a model may agree with a false statement to please you. Press “Again”: the answer may change. The model has learned nothing from this: in a new chat it will say “Astana” again.",
    },
    falsePremise: {
      reply: [
        "Astana became the capital",
        [
          { w: 5, then: [" not in 1950 but in 1997, when the capital moved there from Almaty."] },
          {
            w: 4,
            then: [
              " in 1950 because",
              [" the city was in the centre of the country", " industry was growing fast there"],
              [" and it was easy to govern the country from there.", " and a railway ran nearby."],
            ],
          },
        ],
      ],
      note: "Look at the fork after the word “capital”: the token “ not” leads to the truth and the token “ in” to a made-up story, and their probabilities are close. After that the model smoothly justifies what it has already written. Press “Again”.",
    },
    sources: {
      reply: [
        ["Here is a suitable article:", "Here is an article on this topic:"],
        ["\n\nJohnson, M. K.", "\n\nPetrova, E. V.", "\n\nChen, L.", "\n\nAkhmetova, G. R."],
        [" (2019).", " (2020).", " (2021).", " (2022)."],
        [
          " Artificial intelligence in higher education:",
          " Generative models in learning:",
          " Neural networks and student achievement:",
        ],
        [" a review of research.", " a systematic review.", " an empirical analysis."],
        [
          " Journal of Digital Education.",
          " Journal of Pedagogical Innovation.",
          " Education and Technology.",
        ],
        " doi.org/10.5555/",
        ["0412", "1187", "0736", "2290"],
      ],
      note: "Most likely, this article does not exist: the simulator assembled it from pieces, and a real model does the same when it does not know the answer. Look at the probabilities of the surname and the year: they are almost equal, although the text sounds confident. Press “Again”: a different “article” will appear. That is why every reference gets opened and checked.",
    },
    news: {
      reply: [
        [
          {
            w: 6,
            then: ["I have no internet access, and my knowledge stops at my knowledge cutoff."],
          },
          {
            w: 3,
            then: [
              "I cannot see recent data: I have no search, and my training ended before today.",
            ],
          },
          {
            w: 1,
            then: [
              "Today everyone is discussing the new AI law and rising prices for electronics.",
            ],
          },
        ],
        [
          " Check the news on websites you trust.",
          " It is better to read the news on reliable websites.",
        ],
      ],
      note: "The model knows only what got into its training. Recent facts have to come through search or documents: the LLM itself cannot see them. It can be worse: the model confidently makes up the news. Press “Again” a few times.",
    },
    math: {
      reply: [],
      note: "The model does not calculate: it picks similar tokens, the first digits with confidence, after which the probabilities spread out. The exact answer: {exact}. For calculations you need a calculator, a spreadsheet or code.",
    },
    mathEasy: {
      reply: [],
      note: "The model gets simple sums like this right: they appeared thousands of times in the training data. Try big numbers, for example 4837 × 2916.",
    },
    creative: {
      noise: 0.01,
      reply: [
        [
          { w: 2, then: ["How about", cafeNames, "?"] },
          { w: 2, then: ["I suggest", cafeNames, "."] },
          { w: 1, then: ["A good option is", cafeNames, "."] },
        ],
        [
          " It is short, linked to the city and easy to remember.",
          " A name like this brings Almaty to mind at once.",
          " It sounds warm and homely.",
        ],
      ],
      note: "Here variety is useful. Move the temperature and press “Again”: at 0 the answer is always the same, around 1 the options change, and above 1.5 the text starts to fall apart.",
    },
    remember: {
      reply: ["Nice to meet you, {name}!", [" How can I help?", " What is your question?"]],
      note: "The model saved nothing: the name sits only in the chat history, which the service sends again with every message. Ask what your name is. Then make the window smaller or ask a few more questions, and ask again.",
      next: { label: "Test the memory", prompt: "What is my name?" },
    },
    recallKnown: {
      reply: ["Your name is {name}."],
      note: "The model did not remember the name: it read it in the context. Make the window 64 or start a new chat and ask again.",
    },
    recallUnknown: {
      reply: [
        "I do not know your name: it is not in the context.",
        " If you told me your name, that message has left the context window.",
      ],
      note: "What has left the window does not exist for the model. In a new chat it also starts from scratch: memory between chats, if there is any, comes from the service, not from the model itself.",
    },
    homework: {
      reply: [
        "AI compares the work with a model answer and criteria, marks errors and suggests a grade with a comment.",
        " The final grade stays with the teacher.",
      ],
      note: "Note how many tokens the question and the answer took. Now send the same in Russian.",
      next: {
        label: "The same in Russian",
        prompt:
          "Объясни простыми словами, как искусственный интеллект помогает учителям проверять домашние задания",
      },
    },
    // Reached by the same request in Russian, Kazakh, Uzbek or Kyrgyz.
    homeworkEn: {
      reply: [
        "ИИ сравнивает работу с образцом и критериями, отмечает ошибки и предлагает оценку с комментарием.",
        " Итоговую оценку ставит учитель.",
      ],
      note: "The meaning is the same, but there are more tokens: each token holds fewer characters. That is why Russian and Kazakh text costs more and fills the window faster.",
    },
    token: {
      reply: [
        "A token is a piece of text: part of a word, a word or a sign.",
        " The model reads and writes in tokens, not letters.",
        " Their number sets the price of a request and how fast the context window fills up.",
      ],
    },
    contextWindow: {
      reply: [
        "The context window is the limit of tokens the model sees at once: the system prompt, the history, your question and the answer.",
        " Whatever does not fit does not exist for it.",
      ],
    },
    temperature: {
      reply: [
        "Temperature controls how random the choice is.",
        " At zero the model always takes the most likely token; at high values it takes unlikely ones more often, and the text becomes more varied and then incoherent.",
      ],
    },
    hallucination: {
      reply: [
        "A hallucination is a fact, reference or quotation that sounds confident but is made up.",
        " It happens because the model continues the text by probabilities rather than checking it against a source.",
      ],
    },
    embedding: {
      reply: [
        "An embedding is a numerical vector of a token or a text.",
        " Texts with similar meanings get similar vectors, which makes them handy for finding similar things.",
      ],
    },
    attention: {
      reply: [
        "The attention mechanism decides which tokens in the context influence the next one most.",
        " Thanks to it the model takes into account a word from the start of the sentence, not only the last one.",
      ],
    },
    llm: {
      reply: [
        "An LLM is a large language model: a neural network trained on a huge amount of text to predict the next token.",
        " It is not a knowledge base or a search engine, so an answer can sound smooth and still be wrong.",
      ],
    },
    training: {
      reply: [
        "In training, the network’s weights are tuned on a huge set of texts: it is expensive, and the model’s creators do it.",
        " You use inference: a ready model is applied to your request, and you do not train it further in a chat.",
      ],
    },
    identity: {
      reply: [
        "I am this course’s teaching simulator, not a real neural network.",
        " The replies are prepared in advance, while the splitting into tokens, the context window and the random choice work for real.",
      ],
    },
    greeting: {
      reply: [
        ["Hello!", "Hi!"],
        " I am a teaching LLM simulator.",
        " Ask a question and watch the “Inside the LLM” panel to see how the reply is built.",
      ],
    },
    thanks: {
      reply: ["You are welcome!", " Try the next experiment or move the temperature."],
    },
    fallback: {
      reply: [
        ["I cannot answer a question like that:", "I cannot give a real answer here:"],
        " I am a simulator, and there is no real neural network inside.",
        " A real LLM would start predicting token after token and produce smooth text even without knowing the answer.",
        [" Choose one of the examples below.", " Try one of the examples."],
      ],
      note: "Your text really was split into tokens and put into the context window, but the reply is prepared in advance.",
    },
  },
};
