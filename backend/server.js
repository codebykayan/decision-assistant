require('dotenv').config();

const path = require('path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

const ANALYSIS_TYPES = ['compare', 'evaluate', 'prioritize', 'explore'];
const LANGUAGES = ['ar', 'en'];
const MULTI_ITEM_TYPES = ['compare', 'prioritize'];
const DECISION_MIN_LENGTH = 3;
const DECISION_MAX_LENGTH = 1000;
const MAX_OPTIONS = 10;
const MAX_FACTORS = 10;
const OPTION_MIN_LENGTH = 1;
const OPTION_MAX_LENGTH = 200;
const FACTOR_MIN_LENGTH = 1;
const FACTOR_MAX_LENGTH = 100;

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
      analysisType,
      decision: trimmedDecision,
      options: optionsResult.items,
      factors: factorsResult.items,
      language,
    },
  };
}

const MOCK_TEXT = {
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
    advisoryNote: 'هذا عرض تجريبي (بيانات وهمية) وليس تحليلاً حقيقياً بعد. القرار النهائي يبقى لك دائماً.',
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
    advisoryNote: 'This is a demo (mock data), not a real analysis yet. The final decision is always yours.',
    ideaLabel: (n) => `Mock idea #${n}`,
  },
};

function buildMockResult(data) {
  const t = MOCK_TEXT[data.language];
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
    analysisType,
    summary: t.summary(decision),
    results,
    comparison,
    recommendation: {
      text: t.recommendation,
      reasons: recommendationReasons,
    },
    advisoryNote: t.advisoryNote,
    isMock: true,
  };
}

app.post('/api/analyze', (req, res) => {
  const { errors, data } = validateAnalyzeRequest(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Invalid request.', details: errors });
  }

  res.json(buildMockResult(data));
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
