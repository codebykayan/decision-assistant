const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { GoogleGenAI, Type } = require('@google/genai');

const app = express();
const PORT = process.env.PORT || 3000;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.6-flash';

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY is not set. /api/analyze will fail until it is configured in .env.');
}

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ANALYSIS_TYPES = ['compare', 'single', 'prioritize', 'explore'];
const ANALYSIS_TYPE_WIRE_TO_INTERNAL = { single: 'evaluate' };
const ANALYSIS_TYPE_INTERNAL_TO_WIRE = { evaluate: 'single' };
const LANGUAGES = ['ar', 'en'];
const MULTI_ITEM_TYPES = ['compare', 'prioritize'];
const DECISION_MIN_LENGTH = 3;
const DECISION_MAX_LENGTH = 1000;
const MAX_OPTIONS = 10;
const MAX_FACTORS = 10;
const OPTION_MIN_LENGTH = 1;
const OPTION_MAX_LENGTH = 200;
const FACTOR_MIN_LENGTH = 1;
const FACTOR_MAX_LENGTH = 300;

app.use(helmet());
app.use(express.json({ limit: '10kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use('/api', apiLimiter);

app.use(express.static(path.join(__dirname, 'public'), {
  dotfiles: 'ignore',
  index: 'index.html',
}));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

function validateStringArray(value, { fieldName, maxItems, minLength, maxLength }) {
  if (value === undefined) {
    return { errors: [], items: [] };
  }

  if (!Array.isArray(value)) {
    return { errors: [`${fieldName} must be an array.`], items: [] };
  }

  if (value.length > maxItems) {
    return { errors: [`${fieldName} may contain at most ${maxItems} items.`], items: [] };
  }

  const items = [];
  for (const entry of value) {
    if (typeof entry !== 'string') {
      return { errors: [`each item in ${fieldName} must be a string.`], items: [] };
    }
    const trimmed = entry.trim();
    if (trimmed.length < minLength || trimmed.length > maxLength) {
      return {
        errors: [`each item in ${fieldName} must be between ${minLength} and ${maxLength} characters.`],
        items: [],
      };
    }
    items.push(trimmed);
  }

  return { errors: [], items };
}

function validateAnalyzeRequest(body) {
  const errors = [];

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { errors: ['Request body must be a JSON object.'] };
  }

  const { analysisType, decision, options, factors, language } = body;

  if (typeof analysisType !== 'string' || !ANALYSIS_TYPES.includes(analysisType)) {
    errors.push(`analysisType must be one of: ${ANALYSIS_TYPES.join(', ')}.`);
  }

  if (typeof language !== 'string' || !LANGUAGES.includes(language)) {
    errors.push('language must be "ar" or "en".');
  }

  let trimmedDecision = '';
  if (typeof decision !== 'string') {
    errors.push('decision is required and must be a string.');
  } else {
    trimmedDecision = decision.trim();
    if (trimmedDecision.length < DECISION_MIN_LENGTH || trimmedDecision.length > DECISION_MAX_LENGTH) {
      errors.push(`decision must be between ${DECISION_MIN_LENGTH} and ${DECISION_MAX_LENGTH} characters.`);
    }
  }

  const optionsResult = validateStringArray(options, {
    fieldName: 'options',
    maxItems: MAX_OPTIONS,
    minLength: OPTION_MIN_LENGTH,
    maxLength: OPTION_MAX_LENGTH,
  });
  errors.push(...optionsResult.errors);

  const factorsResult = validateStringArray(factors, {
    fieldName: 'factors',
    maxItems: MAX_FACTORS,
    minLength: FACTOR_MIN_LENGTH,
    maxLength: FACTOR_MAX_LENGTH,
  });
  errors.push(...factorsResult.errors);

  if (
    typeof analysisType === 'string' &&
    MULTI_ITEM_TYPES.includes(analysisType) &&
    optionsResult.errors.length === 0 &&
    optionsResult.items.length < 2
  ) {
    errors.push(`${analysisType} requires at least two options.`);
  }

  if (errors.length > 0) {
    return { errors };
  }

  return {
    errors: [],
    data: {
      analysisType: ANALYSIS_TYPE_WIRE_TO_INTERNAL[analysisType] || analysisType,
      decision: trimmedDecision,
      options: optionsResult.items,
      factors: factorsResult.items,
      language,
    },
  };
}

const ADVISORY_NOTE = {
  ar: 'هذا التحليل استشاري فقط ولا يغني عن حكمك الشخصي. القرار النهائي يبقى لك دائماً.',
  en: 'This analysis is advisory only and does not replace your own judgment. The final decision is always yours.',
};

const ANALYSIS_TYPE_INSTRUCTIONS = {
  compare: 'Analysis type: "compare between options". For every option listed above, add one object ' +
    'to "results" with: "option" (the option\'s exact text), "pros" (array of strings), "cons" (array ' +
    'of strings), and "challenges" (array of strings). Leave "rank" and "reasoning" null. Also set ' +
    '"comparison" to a short overall comparison string between the options.',
  evaluate: 'Analysis type: "evaluate a single option". No options list was given — treat the Decision ' +
    'itself as the single item to evaluate. Return exactly one object in "results" with "option" set to ' +
    'a short restatement of the decision, plus "pros", "cons", and "challenges" arrays. Leave "rank" and ' +
    '"reasoning" null, and set "comparison" to null.',
  prioritize: 'Analysis type: "prioritize by importance". For every item in the options list, add one ' +
    'object to "results" with "option" (the item\'s exact text), "rank" (integer starting at 1 for the ' +
    'highest priority), and "reasoning" (a string explaining that rank). Leave "pros", "cons", and ' +
    '"challenges" null, and set "comparison" to null.',
  explore: 'Analysis type: "explore ideas/solutions". The user described a problem or goal rather than a ' +
    'fixed decision. Propose 3 to 5 possible solutions as objects in "results", each with "option" (a ' +
    'short title for the idea) and "pros"/"cons" arrays. Leave "rank", "reasoning", and "challenges" ' +
    'null, and set "comparison" to null.',
};

const ANALYSIS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    results: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          option: { type: Type.STRING },
          rank: { type: Type.INTEGER, nullable: true },
          reasoning: { type: Type.STRING, nullable: true },
          pros: { type: Type.ARRAY, items: { type: Type.STRING }, nullable: true },
          cons: { type: Type.ARRAY, items: { type: Type.STRING }, nullable: true },
          challenges: { type: Type.ARRAY, items: { type: Type.STRING }, nullable: true },
        },
        required: ['option'],
      },
    },
    comparison: { type: Type.STRING, nullable: true },
    recommendation: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['text', 'reasons'],
    },
  },
  required: ['summary', 'results', 'recommendation'],
};

function buildPrompt(data) {
  const { analysisType, decision, options, factors, language } = data;
  const languageName = language === 'ar' ? 'Arabic' : 'English';

  const lines = [
    'You are an objective decision-analysis assistant for an app called "Bawsala".',
    'Respond with pure JSON only (no markdown, no code fences, no commentary) matching the required schema.',
    `Write all text content (summary, pros, cons, challenges, reasoning, comparison, recommendation) in ${languageName}.`,
    `Decision: "${decision}"`,
    options.length > 0
      ? `Options provided by the user: ${options.map((o, i) => `${i + 1}. ${o}`).join('; ')}`
      : 'No options were provided by the user.',
    factors.length > 0
      ? `Hesitation factors provided by the user: ${factors.join(', ')}`
      : 'No specific hesitation factors were provided.',
    ANALYSIS_TYPE_INSTRUCTIONS[analysisType],
    'The "recommendation.reasons" array must explicitly name which of the user\'s stated hesitation ' +
      'factors (if any) drove the recommendation.',
    'Be specific and grounded in the user\'s actual input; do not give generic advice unrelated to what ' +
      'they wrote.',
  ];

  return lines.join('\n');
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function validateGeminiOutput(analysisType, parsed) {
  if (!parsed || typeof parsed !== 'object') return false;
  if (typeof parsed.summary !== 'string' || parsed.summary.trim().length === 0) return false;
  if (!Array.isArray(parsed.results)) return false;

  for (const item of parsed.results) {
    if (!item || typeof item !== 'object') return false;
    if (typeof item.option !== 'string' || item.option.trim().length === 0) return false;

    if (analysisType === 'prioritize') {
      if (!Number.isInteger(item.rank)) return false;
      if (typeof item.reasoning !== 'string' || item.reasoning.trim().length === 0) return false;
    } else {
      if (!isStringArray(item.pros) || !isStringArray(item.cons)) return false;
      if (analysisType !== 'explore' && !isStringArray(item.challenges)) return false;
    }
  }

  if (parsed.comparison !== null && parsed.comparison !== undefined && typeof parsed.comparison !== 'string') {
    return false;
  }

  if (!parsed.recommendation || typeof parsed.recommendation !== 'object') return false;
  if (typeof parsed.recommendation.text !== 'string' || parsed.recommendation.text.trim().length === 0) return false;
  if (!isStringArray(parsed.recommendation.reasons) || parsed.recommendation.reasons.length === 0) return false;

  return true;
}

async function analyzeWithGemini(data) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  const response = await genAI.models.generateContent({
    model: GEMINI_MODEL,
    contents: buildPrompt(data),
    config: {
      responseMimeType: 'application/json',
      responseSchema: ANALYSIS_RESPONSE_SCHEMA,
    },
  });

  let parsed;
  try {
    parsed = JSON.parse(response.text);
  } catch (err) {
    throw new Error('Gemini returned invalid JSON.');
  }

  if (!validateGeminiOutput(data.analysisType, parsed)) {
    throw new Error('Gemini response failed schema validation.');
  }

  return {
    analysisType: data.analysisType,
    summary: parsed.summary,
    results: parsed.results,
    comparison: parsed.comparison || null,
    recommendation: {
      text: parsed.recommendation.text,
      reasons: parsed.recommendation.reasons,
    },
    advisoryNote: ADVISORY_NOTE[data.language],
    isMock: false,
  };
}

function classifyGeminiError(err) {
  if (!process.env.GEMINI_API_KEY) return 'missing_api_key';

  const status = err && err.status;
  const message = (err && err.message) || '';

  if (/invalid JSON|schema validation/i.test(message)) return 'invalid_response';
  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(message)) return 'quota_exhausted';
  if (status === 404 || /NOT_FOUND|model.*(not available|no longer available)/i.test(message)) return 'model_not_found';
  if (status === 401 || /API_KEY_INVALID|API key not valid/i.test(message)) return 'invalid_api_key';
  if (status === 403 || /PERMISSION_DENIED/i.test(message)) return 'authentication';
  if (status === 400 || /INVALID_ARGUMENT/i.test(message)) return 'malformed_request';
  if (/ENOTFOUND|ECONNREFUSED|ETIMEDOUT|network/i.test(message)) return 'network';

  return 'other';
}

const DEMO_TEXT = {
  ar: {
    summary: (decision) => `تحليل تجريبي (وهمي) لقرارك: "${decision}"`,
    pro: 'ميزة تجريبية محتملة بناءً على السياق المُدخل.',
    con: 'عيب تجريبي محتمل يستحق الانتباه.',
    challenge: 'تحدٍ تجريبي قد يواجهك عند اتخاذ هذا القرار.',
    comparison: 'مقارنة تجريبية بين الخيارات المدخلة، بانتظار التحليل الفعلي عبر الذكاء الاصطناعي.',
    prioritizeReasoning: (option) => `ترتيب تجريبي للعنصر "${option}"، بانتظار التحليل الفعلي.`,
    recommendation: 'هذه توصية تجريبية لأغراض العرض فقط، وليست نتيجة تحليل حقيقي بعد.',
    reasonWithFactor: (factor) => `تم أخذ عامل "${factor}" بعين الاعتبار في هذا التحليل التجريبي.`,
    reasonGeneric: 'لم يتم إدخال عوامل تردد، لذلك تم استخدام سبب عام تجريبي.',
    ideaLabel: (n) => `فكرة تجريبية رقم ${n}`,
  },
  en: {
    summary: (decision) => `Mock (demo) analysis for your decision: "${decision}"`,
    pro: 'A possible mock advantage based on the given context.',
    con: 'A possible mock drawback worth noting.',
    challenge: 'A mock challenge you might face with this decision.',
    comparison: 'A mock comparison between the provided options, pending real AI analysis.',
    prioritizeReasoning: (option) => `Mock ranking reasoning for "${option}", pending real analysis.`,
    recommendation: 'This is a mock recommendation for demo purposes only, not a real analysis result yet.',
    reasonWithFactor: (factor) => `The factor "${factor}" was considered in this mock analysis.`,
    reasonGeneric: 'No hesitation factors were provided, so a generic mock reason was used.',
    ideaLabel: (n) => `Mock idea #${n}`,
  },
};

function buildDemoResult(data) {
  const t = DEMO_TEXT[data.language];
  const { analysisType, decision, options, factors } = data;

  let results = [];
  let comparison = null;

  if (analysisType === 'compare') {
    results = options.map((option) => ({
      option,
      pros: [t.pro],
      cons: [t.con],
      challenges: [t.challenge],
    }));
    comparison = t.comparison;
  } else if (analysisType === 'evaluate') {
    results = [
      {
        option: decision,
        pros: [t.pro],
        cons: [t.con],
        challenges: [t.challenge],
      },
    ];
  } else if (analysisType === 'prioritize') {
    results = options.map((option, index) => ({
      rank: index + 1,
      option,
      reasoning: t.prioritizeReasoning(option),
    }));
  } else if (analysisType === 'explore') {
    const ideas = options.length > 0 ? options : [1, 2, 3].map((n) => t.ideaLabel(n));
    results = ideas.map((idea) => ({
      option: idea,
      pros: [t.pro],
      cons: [t.con],
    }));
  }

  const recommendationReasons = factors.length > 0
    ? factors.map((factor) => t.reasonWithFactor(factor))
    : [t.reasonGeneric];

  return {
    analysisType: data.analysisType,
    summary: t.summary(decision),
    results,
    comparison,
    recommendation: {
      text: t.recommendation,
      reasons: recommendationReasons,
    },
    advisoryNote: ADVISORY_NOTE[data.language],
    isMock: true,
  };
}

app.post('/api/analyze', async (req, res) => {
  const { errors, data } = validateAnalyzeRequest(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Invalid request.', details: errors });
  }

  try {
    const result = await analyzeWithGemini(data);
    result.analysisType = ANALYSIS_TYPE_INTERNAL_TO_WIRE[result.analysisType] || result.analysisType;
    return res.json(result);
  } catch (err) {
    console.error(`Falling back to demo mode (${classifyGeminiError(err)}):`, err);
    const demoResult = buildDemoResult(data);
    demoResult.analysisType = ANALYSIS_TYPE_INTERNAL_TO_WIRE[demoResult.analysisType] || demoResult.analysisType;
    return res.json(demoResult);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.status === 400 || err.statusCode === 400) {
    return res.status(400).json({ error: 'Invalid request body.' });
  }
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
