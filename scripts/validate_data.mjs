import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

async function main() {
  const vite = await createServer({
    root: ROOT,
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const data = await vite.ssrLoadModule('/src/data/index.ts');
    const {
      ALL_QUESTIONS,
      DCDC_QUESTIONS,
      DCAC_QUESTIONS,
      QUESTION_MAP,
      FIGURES,
      MOCK_EXAMS,
      ESSAY_MODELS,
      PAST_EXAMS,
      EXAM_ANALYTICS,
      EXERCISE_FREQUENCY_STATS,
      THEORY_FREQUENCY_STATS,
    } = data;

    // 1. Question counts
    console.log('--- 1. Checking Question Counts & Chapter/Kind Breakdown ---');
    if (!Array.isArray(ALL_QUESTIONS) || ALL_QUESTIONS.length !== 200) {
      fail(`Expected ALL_QUESTIONS.length === 200, got ${ALL_QUESTIONS?.length}`);
    }
    const dcdc = ALL_QUESTIONS.filter((q) => q.chapter === 'DC-DC');
    const dcac = ALL_QUESTIONS.filter((q) => q.chapter === 'DC-AC');
    const dcdcTh = dcdc.filter((q) => q.kind === 'theory');
    const dcdcEx = dcdc.filter((q) => q.kind === 'exercise');
    const dcacTh = dcac.filter((q) => q.kind === 'theory');
    const dcacEx = dcac.filter((q) => q.kind === 'exercise');

    console.log(
      `Total: ${ALL_QUESTIONS.length} | DC-DC: ${dcdc.length} (${dcdcTh.length} theory, ${dcdcEx.length} exercise) | DC-AC: ${dcac.length} (${dcacTh.length} theory, ${dcacEx.length} exercise)`
    );

    if (DCDC_QUESTIONS.length !== 100) fail(`DCDC_QUESTIONS.length = ${DCDC_QUESTIONS.length}, expected 100`);
    if (DCAC_QUESTIONS.length !== 100) fail(`DCAC_QUESTIONS.length = ${DCAC_QUESTIONS.length}, expected 100`);
    if (dcdc.length !== 100) fail(`DC-DC count = ${dcdc.length}, expected 100`);
    if (dcac.length !== 100) fail(`DC-AC count = ${dcac.length}, expected 100`);
    if (dcdcTh.length !== 50 || dcdcEx.length !== 50) {
      fail(`DC-DC split = ${dcdcTh.length} theory / ${dcdcEx.length} exercise, expected 50/50`);
    }
    if (dcacTh.length !== 50 || dcacEx.length !== 50) {
      fail(`DC-AC split = ${dcacTh.length} theory / ${dcacEx.length} exercise, expected 50/50`);
    }

    // 2. Duplicate IDs & question field validity
    console.log('--- 2. Checking Duplicate IDs & Question Options ---');
    const seenIds = new Set();
    for (const q of ALL_QUESTIONS) {
      if (!q.id || typeof q.id !== 'string') {
        fail(`Question missing valid id: ${JSON.stringify(q).slice(0, 120)}`);
        continue;
      }
      if (seenIds.has(q.id)) {
        fail(`Duplicate question id: ${q.id}`);
      }
      seenIds.add(q.id);

      if (!q.prompt || typeof q.prompt !== 'string' || !q.prompt.trim()) {
        fail(`${q.id}: empty prompt`);
      }
      if (!q.explanation || typeof q.explanation !== 'string' || !q.explanation.trim()) {
        fail(`${q.id}: empty explanation`);
      }
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        fail(`${q.id}: options must have length 4, got ${q.options?.length}`);
      } else {
        const trimmed = q.options.map((o) => (typeof o === 'string' ? o.trim() : ''));
        if (trimmed.some((o) => o.length === 0)) {
          fail(`${q.id}: has empty option`);
        }
        if (new Set(trimmed).size !== 4) {
          fail(`${q.id}: duplicate options found: ${JSON.stringify(q.options)}`);
        }
      }
      if (![0, 1, 2, 3].includes(q.correctIndex)) {
        fail(`${q.id}: invalid correctIndex ${q.correctIndex}`);
      }
    }
    console.log(`Unique IDs verified: ${seenIds.size}`);

    // 3. Figures & Broken images
    console.log('--- 3. Checking Figures & Referenced figureIds ---');
    const figEntries = Object.entries(FIGURES);
    console.log(`FIGURES entries: ${figEntries.length}`);
    for (const [key, fig] of figEntries) {
      if (fig.id !== key) {
        fail(`FIGURES['${key}'].id mismatch: '${fig.id}'`);
      }
      const figPath = path.join(ROOT, 'public', 'exam-figs', fig.filename);
      if (!fs.existsSync(figPath)) {
        fail(`Missing figure file for ${key}: ${figPath}`);
      } else {
        const stat = fs.statSync(figPath);
        if (stat.size <= 500) {
          fail(`Figure file too small (${stat.size} bytes <= 500) for ${key}: ${fig.filename}`);
        }
      }
    }

    let qFigRefs = 0;
    for (const q of ALL_QUESTIONS) {
      if (q.figureId !== undefined && q.figureId !== null && q.figureId !== '') {
        qFigRefs++;
        if (!FIGURES[q.figureId]) {
          fail(`Question ${q.id} references unknown figureId: '${q.figureId}'`);
        }
      }
    }
    let essayFigRefs = 0;
    for (const e of ESSAY_MODELS) {
      if (Array.isArray(e.figureIds)) {
        for (const fid of e.figureIds) {
          essayFigRefs++;
          if (!FIGURES[fid]) {
            fail(`Essay ${e.id} references unknown figureId: '${fid}'`);
          }
        }
      }
    }
    console.log(`Verified ${figEntries.length} figure files (>500B), ${qFigRefs} question figureRefs, ${essayFigRefs} essay figureRefs.`);

    // 4. Out-of-syllabus keyword scan
    console.log('--- 4. Scanning for Out-of-Syllabus Keywords ---');
    const forbiddenRules = [
      { label: 'chỉnh lưu', regex: /chỉnh\s*lưu/gi },
      { label: 'rectifier', regex: /\brectifier\b/gi },
      { label: 'thyristor', regex: /\bthyristor\b/gi },
      { label: 'SCR', regex: /\bSCR\b/g },
      { label: 'flyback', regex: /\bflyback\b/gi },
      { label: 'forward', regex: /\bforward\b/gi },
      { label: 'SVPWM', regex: /\bSVPWM\b/gi },
      { label: 'AC-AC', regex: /\bAC\s*[-–]\s*AC\b/gi },
      { label: 'cycloconverter', regex: /\bcycloconverter\b/gi },
      { label: 'triac', regex: /\btriac\b/gi },
    ];

    for (const q of ALL_QUESTIONS) {
      const fields = [
        ['prompt', q.prompt],
        ['explanation', q.explanation],
        ['tip', q.tip || ''],
        ...q.options.map((opt, idx) => [`option[${idx}]`, opt]),
      ];
      for (const [fieldName, text] of fields) {
        for (const rule of forbiddenRules) {
          rule.regex.lastIndex = 0;
          if (rule.regex.test(text)) {
            fail(`Out-of-syllabus keyword '${rule.label}' found in ${q.id}.${fieldName}: "${text}"`);
          }
        }
      }
    }
    for (const e of ESSAY_MODELS) {
      const text = [e.title, e.problemStatement, e.finalAnswer, ...e.steps.map((s) => s.content)].join('\n');
      for (const rule of forbiddenRules) {
        rule.regex.lastIndex = 0;
        if (rule.regex.test(text)) {
          fail(`Out-of-syllabus keyword '${rule.label}' found in essay ${e.id}`);
        }
      }
    }

    // 5. Mock exams validation
    console.log('--- 5. Checking MOCK_EXAMS ---');
    if (!Array.isArray(MOCK_EXAMS) || MOCK_EXAMS.length !== 4) {
      fail(`Expected 4 MOCK_EXAMS, got ${MOCK_EXAMS?.length}`);
    } else {
      for (const exam of MOCK_EXAMS) {
        if (exam.durationMinutes !== 90) {
          fail(`${exam.id}: durationMinutes=${exam.durationMinutes}, expected 90`);
        }
        if (!Array.isArray(exam.questionIds) || exam.questionIds.length !== 25) {
          fail(`${exam.id}: questionIds.length=${exam.questionIds?.length}, expected 25`);
          continue;
        }
        const uniqueQ = new Set(exam.questionIds);
        if (uniqueQ.size !== 25) {
          fail(`${exam.id}: duplicate questionIds (${uniqueQ.size} unique out of 25)`);
        }
        let exCount = 0;
        let thCount = 0;
        let dcdcCount = 0;
        let dcacCount = 0;
        let dcdcExCount = 0;
        let dcacExCount = 0;
        for (const qid of exam.questionIds) {
          const q = QUESTION_MAP[qid];
          if (!q) {
            fail(`${exam.id}: invalid questionId '${qid}'`);
            continue;
          }
          if (q.kind === 'exercise') exCount++;
          else if (q.kind === 'theory') thCount++;
          if (q.chapter === 'DC-DC') {
            dcdcCount++;
            if (q.kind === 'exercise') dcdcExCount++;
          } else if (q.chapter === 'DC-AC') {
            dcacCount++;
            if (q.kind === 'exercise') dcacExCount++;
          }
        }
        console.log(
          `${exam.id}: ${exam.questionIds.length} Qs, ${exam.durationMinutes}m | ex=${exCount}, th=${thCount} | DC-DC=${dcdcCount} (ex=${dcdcExCount}), DC-AC=${dcacCount} (ex=${dcacExCount})`
        );
        if (exCount !== 15 || thCount !== 10) {
          fail(`${exam.id}: expected 15 exercise + 10 theory, got ${exCount} ex + ${thCount} th`);
        }
        if (!((dcdcCount === 12 && dcacCount === 13) || (dcdcCount === 13 && dcacCount === 12))) {
          fail(`${exam.id}: unbalanced chapters DC-DC=${dcdcCount}, DC-AC=${dcacCount}`);
        }
        if (!((dcdcExCount === 7 && dcacExCount === 8) || (dcdcExCount === 8 && dcacExCount === 7))) {
          fail(`${exam.id}: unbalanced exercise split DC-DC=${dcdcExCount}, DC-AC=${dcacExCount}`);
        }
      }
    }

    // 6. Essay models validation
    console.log('--- 6. Checking ESSAY_MODELS ---');
    if (!Array.isArray(ESSAY_MODELS) || ESSAY_MODELS.length !== 12) {
      fail(`Expected 12 ESSAY_MODELS, got ${ESSAY_MODELS?.length}`);
    } else {
      const seenEssayIds = new Set();
      for (const e of ESSAY_MODELS) {
        if (seenEssayIds.has(e.id)) fail(`Duplicate essay id: ${e.id}`);
        seenEssayIds.add(e.id);
        const totalPts = e.steps.reduce((acc, s) => acc + Number(s.points || 0), 0);
        if (Math.abs(totalPts - 10) > 1e-6) {
          fail(`Essay ${e.id}: step points sum to ${totalPts}, expected 10`);
        }
      }
      console.log(`Verified ${ESSAY_MODELS.length} essay models (all sum to 10 pts).`);
    }

    // 7. Past exams validation (12 exams & figures on disk)
    console.log('--- 7. Checking PAST_EXAMS & public/past-exams/ ---');
    const pastExamMap = new Map();
    const pastQuestionMap = new Map();
    const seenPastExamIds = new Set();
    const seenPastQIds = new Set();
    const referencedPastFiles = new Set();
    let totalPastQuestions = 0;
    let inSyllabusPastCount = 0;
    let outSyllabusPastCount = 0;
    let pastFigCount = 0;

    if (!Array.isArray(PAST_EXAMS) || PAST_EXAMS.length !== 12) {
      fail(`Expected 12 PAST_EXAMS, got ${PAST_EXAMS?.length}`);
    } else {
      for (const exam of PAST_EXAMS) {
        if (!exam.id || typeof exam.id !== 'string') {
          fail(`PastExam missing valid id`);
          continue;
        }
        if (seenPastExamIds.has(exam.id)) {
          fail(`Duplicate PastExam id: ${exam.id}`);
        }
        seenPastExamIds.add(exam.id);
        pastExamMap.set(exam.id, exam);
        const qMap = new Map();
        pastQuestionMap.set(exam.id, qMap);

        if (!Array.isArray(exam.questions) || exam.questions.length === 0) {
          fail(`PastExam ${exam.id}: has no questions`);
          continue;
        }

        for (const q of exam.questions) {
          totalPastQuestions++;
          if (!q.id || typeof q.id !== 'string') {
            fail(`PastExam ${exam.id}: question missing valid id`);
            continue;
          }
          if (seenPastQIds.has(q.id)) {
            fail(`Duplicate PastExamQuestion id: ${q.id}`);
          }
          seenPastQIds.add(q.id);
          qMap.set(q.id, q);

          if (q.inCurrentSyllabus) inSyllabusPastCount++;
          else outSyllabusPastCount++;

          const hasPrompt = typeof q.prompt === 'string' && q.prompt.trim().length > 0;
          const hasSubQuestions = Array.isArray(q.subQuestions) && q.subQuestions.length > 0;
          if (!hasPrompt && !hasSubQuestions) {
            fail(`${q.id}: must have non-empty prompt or subQuestions`);
          }
          if (Array.isArray(q.subQuestions)) {
            for (const sq of q.subQuestions) {
              if (!sq.prompt || !sq.prompt.trim()) {
                fail(`${q.id} (${sq.label}): empty subQuestion prompt`);
              }
              if (!sq.answer || !sq.answer.trim()) {
                fail(`${q.id} (${sq.label}): empty subQuestion answer`);
              }
            }
          }

          if (Array.isArray(q.figures)) {
            for (const fig of q.figures) {
              pastFigCount++;
              if (!fig.filename || typeof fig.filename !== 'string') {
                fail(`${q.id}: figure missing filename`);
                continue;
              }
              const relKey = `${exam.id}/${fig.filename}`;
              referencedPastFiles.add(relKey);
              const figPath = path.join(ROOT, 'public', 'past-exams', exam.id, fig.filename);
              if (!fs.existsSync(figPath)) {
                fail(`${q.id}: missing past-exam figure ${figPath}`);
              } else {
                const stat = fs.statSync(figPath);
                if (stat.size <= 500) {
                  fail(`${q.id}: past-exam figure too small (${stat.size}B <= 500B): ${relKey}`);
                }
              }
            }
          }
        }
      }

      // Scan public/past-exams for orphaned files or unexpected dirs
      const pastExamsDir = path.join(ROOT, 'public', 'past-exams');
      const orphanedFiles = [];
      if (fs.existsSync(pastExamsDir)) {
        for (const dirEntry of fs.readdirSync(pastExamsDir, { withFileTypes: true })) {
          if (!dirEntry.isDirectory()) {
            orphanedFiles.push(dirEntry.name);
            continue;
          }
          const subDir = path.join(pastExamsDir, dirEntry.name);
          for (const fileEntry of fs.readdirSync(subDir, { withFileTypes: true })) {
            const relKey = `${dirEntry.name}/${fileEntry.name}`;
            if (!referencedPastFiles.has(relKey)) {
              orphanedFiles.push(relKey);
            }
          }
        }
      }
      if (orphanedFiles.length > 0) {
        warn(`Orphaned files in public/past-exams/ (${orphanedFiles.length}): ${orphanedFiles.join(', ')}`);
      }
      console.log(
        `Verified ${PAST_EXAMS.length} past exams, ${totalPastQuestions} Qs (${inSyllabusPastCount} in-syllabus, ${outSyllabusPastCount} out-of-syllabus), ${pastFigCount} figure refs (${referencedPastFiles.size} unique files >500B), ${orphanedFiles.length} orphaned files.`
      );
    }

    // 8. Exam Analytics & Frequency Stats validation
    console.log('--- 8. Checking EXAM_ANALYTICS & Frequency Stats ---');
    const allStats = [
      ...(Array.isArray(EXERCISE_FREQUENCY_STATS) ? EXERCISE_FREQUENCY_STATS : []),
      ...(Array.isArray(THEORY_FREQUENCY_STATS) ? THEORY_FREQUENCY_STATS : []),
    ];
    if (!Array.isArray(EXERCISE_FREQUENCY_STATS) || EXERCISE_FREQUENCY_STATS.length === 0) {
      fail('EXERCISE_FREQUENCY_STATS is missing or empty');
    }
    if (!Array.isArray(THEORY_FREQUENCY_STATS) || THEORY_FREQUENCY_STATS.length === 0) {
      fail('THEORY_FREQUENCY_STATS is missing or empty');
    }

    const seenStatIds = new Set();
    let totalStatRefs = 0;
    for (const stat of allStats) {
      if (seenStatIds.has(stat.id)) {
        fail(`Duplicate FrequencyStatItem id: ${stat.id}`);
      }
      seenStatIds.add(stat.id);
      if (typeof stat.appearances !== 'number' || stat.appearances < 1 || stat.appearances > 12) {
        fail(`Stat ${stat.id}: invalid appearances=${stat.appearances} (must be 1..12)`);
      }
      if (stat.totalExams !== 12) {
        fail(`Stat ${stat.id}: totalExams=${stat.totalExams}, expected 12`);
      }
      if (!Array.isArray(stat.examRefs) || stat.examRefs.length === 0) {
        fail(`Stat ${stat.id}: empty examRefs`);
        continue;
      }
      for (const ref of stat.examRefs) {
        totalStatRefs++;
        if (!pastExamMap.has(ref.examId)) {
          fail(`Stat ${stat.id}: unknown examId '${ref.examId}'`);
        } else if (!pastQuestionMap.get(ref.examId).has(ref.questionId)) {
          fail(`Stat ${stat.id}: unknown questionId '${ref.questionId}' in exam '${ref.examId}'`);
        }
      }
    }

    let pillarRefsCount = 0;
    if (!EXAM_ANALYTICS || EXAM_ANALYTICS.totalExams !== 12) {
      fail(`EXAM_ANALYTICS.totalExams=${EXAM_ANALYTICS?.totalExams}, expected 12`);
    } else {
      if (EXAM_ANALYTICS.totalQuestions !== totalPastQuestions) {
        fail(`EXAM_ANALYTICS.totalQuestions=${EXAM_ANALYTICS.totalQuestions}, actual=${totalPastQuestions}`);
      }
      if (EXAM_ANALYTICS.inSyllabusCount !== inSyllabusPastCount) {
        fail(`EXAM_ANALYTICS.inSyllabusCount=${EXAM_ANALYTICS.inSyllabusCount}, actual=${inSyllabusPastCount}`);
      }
      if (EXAM_ANALYTICS.outOfSyllabusCount !== outSyllabusPastCount) {
        fail(`EXAM_ANALYTICS.outOfSyllabusCount=${EXAM_ANALYTICS.outOfSyllabusCount}, actual=${outSyllabusPastCount}`);
      }
      for (const pillar of EXAM_ANALYTICS.topMustKnowPillars || []) {
        for (const ref of pillar.targetExamRefs || []) {
          pillarRefsCount++;
          if (!pastExamMap.has(ref.examId)) {
            fail(`EXAM_ANALYTICS pillar '${pillar.title}': unknown examId '${ref.examId}'`);
          } else if (!pastQuestionMap.get(ref.examId).has(ref.questionId)) {
            fail(`EXAM_ANALYTICS pillar '${pillar.title}': unknown questionId '${ref.questionId}' in exam '${ref.examId}'`);
          }
        }
      }
    }
    console.log(
      `Verified ${EXERCISE_FREQUENCY_STATS.length} exercise stats + ${THEORY_FREQUENCY_STATS.length} theory stats (${totalStatRefs} examRefs) and EXAM_ANALYTICS (${pillarRefsCount} pillar refs).`
    );

    console.log('\n=== VALIDATION SUMMARY ===');
    if (warnings.length > 0) {
      console.log(`Warnings (${warnings.length}):`);
      for (const w of warnings) console.log(`  [WARN] ${w}`);
    }
    if (errors.length > 0) {
      console.error(`FAILED with ${errors.length} error(s):`);
      for (const err of errors) console.error(`  [ERR] ${err}`);
      process.exitCode = 1;
    } else {
      console.log('ALL STATIC DATA CHECKS PASSED!');
    }
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
