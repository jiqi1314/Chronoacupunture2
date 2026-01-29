import { Solar, Lunar } from 'lunar-typescript';
import { AcupointResult, CalculationDetail, FullAnalysis, SearchResult, DailyScheduleItem } from '../types';

// 八法逐日干支基数歌 Data Map
const DAY_STEM_SCORES: Record<string, number> = {
  '甲': 10, '己': 10,
  '乙': 9, '庚': 9,
  '丁': 8, '壬': 8,
  '戊': 7, '癸': 7,
  '丙': 7, '辛': 7
};

const DAY_BRANCH_SCORES: Record<string, number> = {
  '辰': 10, '戌': 10, '丑': 10, '未': 10,
  '申': 9, '酉': 9,
  '寅': 8, '卯': 8,
  '巳': 7, '午': 7, '亥': 7, '子': 7
};

// 八法临时干支基数歌 Data Map
const HOUR_STEM_SCORES: Record<string, number> = {
  '甲': 9, '己': 9,
  '乙': 8, '庚': 8,
  '丙': 7, '辛': 7,
  '丁': 6, '壬': 6,
  '戊': 5, '癸': 5
};

const HOUR_BRANCH_SCORES: Record<string, number> = {
  '子': 9, '午': 9,
  '丑': 8, '未': 8,
  '寅': 7, '申': 7,
  '卯': 6, '酉': 6,
  '辰': 5, '戌': 5,
  '巳': 4, '亥': 4
};

// Acupoint Mapping (八法歌)
const ACUPOINTS: Record<number, AcupointResult> = {
  1: { 
    code: 1, 
    gua: '坎', 
    name: '申脈', 
    meridian: '足太陽膀胱經', 
    bodyPart: 'foot',
    description: '八脈交會穴之一，通陽蹺脈',
    position: '在足外側部，外踝直下方凹陷中。',
    functions: '補陽益氣，疏導水濕，安神定志，舒筋利腰。',
    indications: '頭痛，眩暈，癲狂，癇證，腰腿痠痛，目赤腫痛，失眠。'
  },
  2: { 
    code: 2, 
    gua: '坤', 
    name: '照海', 
    meridian: '足少陰腎經', 
    bodyPart: 'foot',
    description: '八脈交會穴之一，通陰蹺脈',
    position: '在足內側，內踝尖正下方凹陷處。',
    functions: '滋腎清熱，通調二陰，安神。',
    indications: '咽喉乾痛，目赤腫痛，失眠，癲癇，月經不調，痛經，赤白帶下，小便頻數。'
  },
  3: { 
    code: 3, 
    gua: '震', 
    name: '外關', 
    meridian: '手少陽三焦經', 
    bodyPart: 'hand',
    description: '八脈交會穴之一，通陽維脈',
    position: '在前臂背側，當陽池與肘尖的連線上，腕背橫紋上2寸，尺骨與橈骨之間。',
    functions: '解表熱，聰耳明目，通經活絡。',
    indications: '熱病，頭痛，頰痛，耳聾，耳鳴，目赤腫痛，脅痛，肩背痛，肘臂屈伸不利，手指疼痛。'
  },
  4: { 
    code: 4, 
    gua: '巽', 
    name: '足臨泣', 
    meridian: '足少陽膽經', 
    bodyPart: 'foot',
    description: '八脈交會穴之一，通帶脈',
    position: '在足背外側，當足四趾本節（第四蹠趾關節）的後方，小趾伸肌腱的外側凹陷處。',
    functions: '清泄肝膽，通調帶脈，明目聰耳。',
    indications: '頭痛，目外眥痛，目眩，乳癰，瘰癧，脅肋痛，月經不調，足跗腫痛。'
  },
  5: { 
    code: 5, 
    gua: '坤', 
    name: '照海', 
    meridian: '足少陰腎經', 
    bodyPart: 'foot',
    description: '八脈交會穴之一，通陰蹺脈 (寄坤宮)',
    position: '在足內側，內踝尖正下方凹陷處。',
    functions: '滋腎清熱，通調二陰，安神。',
    indications: '咽喉乾痛，目赤腫痛，失眠，癲癇，月經不調，痛經，赤白帶下，小便頻數。'
  },
  6: { 
    code: 6, 
    gua: '乾', 
    name: '公孫', 
    meridian: '足太陰脾經', 
    bodyPart: 'foot',
    description: '八脈交會穴之一，通衝脈',
    position: '在足內側緣，當第一蹠骨基底的前下方。',
    functions: '健脾益胃，調理沖脈。',
    indications: '胃痛，嘔吐，腹痛，腹瀉，痢疾，心煩失眠，發狂。'
  },
  7: { 
    code: 7, 
    gua: '兌', 
    name: '後溪', 
    meridian: '手太陽小腸經', 
    bodyPart: 'hand',
    description: '八脈交會穴之一，通督脈',
    position: '在手掌尺側，微握拳，當第5指掌關節後遠側掌橫紋頭赤白肉際。',
    functions: '清心泄熱，通督脈，固表汗，明目。',
    indications: '頭項強痛，目赤，耳聾，咽喉腫痛，腰背痛，癲狂癇，瘧疾，手指及肘臂攣痛。'
  },
  8: { 
    code: 8, 
    gua: '艮', 
    name: '內關', 
    meridian: '手厥陰心包經', 
    bodyPart: 'hand',
    description: '八脈交會穴之一，通陰維脈',
    position: '在前臂掌側，當曲澤與大陵的連線上，腕橫紋上2寸，掌長肌腱與橈側腕屈肌腱之間。',
    functions: '寧心安神，理氣止痛。',
    indications: '心痛，心悸，胸悶，脅痛，胃痛，噁心，嘔吐，癲狂，癇證，失眠，熱病，煩躁。'
  },
  9: { 
    code: 9, 
    gua: '離', 
    name: '列缺', 
    meridian: '手太陰肺經', 
    bodyPart: 'hand',
    description: '八脈交會穴之一，通任脈',
    position: '在前臂橈側緣，橈骨莖突上方，腕橫紋上1.5寸，當肱橈肌與拇長展肌腱之間。',
    functions: '宣肺平喘，利水通經。',
    indications: '咳嗽，氣喘，少氣不足以息，偏、正頭痛，頸項強痛，咽喉腫痛，口眼歪斜，牙痛，手腕痛無力。'
  },
};

// Pairing Logic for Eight Techniques (八法配穴)
interface PairInfo {
  match: number;
  symptoms: string;
}

const PAIR_DEFINITIONS: Record<number, PairInfo> = {
  1: { match: 7, symptoms: '頸肩目內眥病' }, // 申脈 -> 後溪
  2: { match: 9, symptoms: '咽喉胸膈病' },   // 照海 -> 列缺
  3: { match: 4, symptoms: '頭面耳病' },     // 外關 -> 足臨泣
  4: { match: 3, symptoms: '頭面耳病' },     // 足臨泣 -> 外關
  5: { match: 9, symptoms: '咽喉胸膈病' },   // 照海(5) -> 列缺
  6: { match: 8, symptoms: '心胸胃病' },     // 公孫 -> 內關
  7: { match: 1, symptoms: '頸肩目內眥病' }, // 後溪 -> 申脈
  8: { match: 6, symptoms: '心胸胃病' },     // 內關 -> 公孫
  9: { match: 2, symptoms: '咽喉胸膈病' },   // 列缺 -> 照海
};


// Helper to determine Yang/Yin day based on Day Stem
const YANG_STEMS = ['甲', '丙', '戊', '庚', '壬'];

export const calculateLingGui = (date: Date): FullAnalysis => {
  // Adjust calculation date: 23:00 starts the next day (Zi hour)
  // If the hour is 23 (11 PM), we treat it as the start of the next day.
  // We effectively shift the calculation time to 00:00 of the next day to ensure
  // the Day Stem/Branch and Hour Stem (Zi) are calculated for the new day.
  const calculationDate = new Date(date);
  if (date.getHours() >= 23) {
    calculationDate.setTime(date.getTime() + 60 * 60 * 1000); // Add 1 hour
  }

  // 1. Convert to Lunar/GanZhi using the calculation date
  const solar = Solar.fromDate(calculationDate);
  const lunar = solar.getLunar();

  const dayStem = lunar.getDayGan();
  const dayBranch = lunar.getDayZhi();
  const hourStem = lunar.getTimeGan();
  const hourBranch = lunar.getTimeZhi();

  // 2. Get Scores
  const dayStemScore = DAY_STEM_SCORES[dayStem] || 0;
  const dayBranchScore = DAY_BRANCH_SCORES[dayBranch] || 0;
  const hourStemScore = HOUR_STEM_SCORES[hourStem] || 0;
  const hourBranchScore = HOUR_BRANCH_SCORES[hourBranch] || 0;

  // 3. Calculation
  const totalScore = dayStemScore + dayBranchScore + hourStemScore + hourBranchScore;
  const isYangDay = YANG_STEMS.includes(dayStem);
  
  const divisor = isYangDay ? 9 : 6;
  const remainder = totalScore % divisor;
  
  // Rule: If remainder is 0, use the divisor (9 or 6) as the number.
  const finalNumber = remainder === 0 ? divisor : remainder;

  const acupoint = ACUPOINTS[finalNumber];

  // 4. Find Pair
  const pairInfo = PAIR_DEFINITIONS[finalNumber];
  const pairedAcupoint = pairInfo ? ACUPOINTS[pairInfo.match] : undefined;
  const symptoms = pairInfo ? pairInfo.symptoms : undefined;


  return {
    gregorianDate: date, // Keep original date for display
    lunarString: `${lunar.getYearInGanZhi()}年 ${lunar.getMonthInGanZhi()}月 ${dayStem}${dayBranch}日 ${hourStem}${hourBranch}時`,
    detail: {
      dayStem, dayBranch, hourStem, hourBranch,
      dayStemScore, dayBranchScore, hourStemScore, hourBranchScore,
      totalScore,
      isYangDay,
      divisor,
      remainder,
      finalNumber
    },
    acupoint,
    pairedAcupoint,
    symptoms
  };
};

/**
 * Search future time slots for specific acupoints or symptoms
 */
export const searchFutureOpenings = (startFrom: Date, query: string, daysToLookAhead: number = 10): SearchResult[] => {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) return [];

  const results: SearchResult[] = [];
  const MAX_RESULTS = 20;

  // Start checking from the *next* hour to avoid redundancy with current display,
  // or just start from current hour. Let's start from current.
  // We iterate by 2 hours (approx 1 Chinese hour) to be efficient, but we align to odd hours (1, 3, 5...)
  // because Chinese hours (Zi, Chou...) are centered around even hours (Zi: 23-01, Chou: 01-03).
  // A safe bet is checking every odd hour: 01:00, 03:00, etc.
  
  let iteratorTime = new Date(startFrom);
  iteratorTime.setMinutes(0);
  iteratorTime.setSeconds(0);
  
  // Align to the next odd hour to be safely inside a Chinese hour block
  // (e.g., if now is 10:30, next is 11:00 (Wu). If 11:30, next is 13:00 (Wei))
  // Simplified: just start at current hour and increment by 2. 
  // calculateLingGui handles the 23:00 boundary correctly.
  
  const endTime = new Date(startFrom.getTime() + daysToLookAhead * 24 * 60 * 60 * 1000);

  while (iteratorTime < endTime && results.length < MAX_RESULTS) {
    const analysis = calculateLingGui(iteratorTime);
    let matchType: 'main' | 'pair' | 'symptom' | null = null;
    let highlight = '';

    // Check Main Acupoint Name
    if (analysis.acupoint.name.includes(normalizedQuery)) {
      matchType = 'main';
      highlight = analysis.acupoint.name;
    } 
    // Check Paired Acupoint Name
    else if (analysis.pairedAcupoint && analysis.pairedAcupoint.name.includes(normalizedQuery)) {
      matchType = 'pair';
      highlight = analysis.pairedAcupoint.name;
    }
    // Check Symptoms (Pairing symptoms)
    else if (analysis.symptoms && analysis.symptoms.includes(normalizedQuery)) {
      matchType = 'symptom';
      highlight = analysis.symptoms;
    }
    // Check Main Indications (Detailed symptoms)
    else if (analysis.acupoint.indications.includes(normalizedQuery)) {
      matchType = 'symptom';
      highlight = `主治: ${analysis.acupoint.indications}`;
    }

    if (matchType) {
      // Avoid duplicate consecutive results (since we step by 2 hours, sometimes we might hit same slot logic if not careful, but 2h step should be unique slots)
      // Actually, since we want distinct openings, we should add it.
      results.push({
        date: new Date(iteratorTime),
        analysis,
        matchType,
        highlight
      });
    }

    // Advance 2 hours (standard Chinese hour duration)
    iteratorTime.setTime(iteratorTime.getTime() + 2 * 60 * 60 * 1000);
  }

  return results;
};

// Chinese Hour Branches ordered 00:00 to 22:00
// Zi (23-01) -> handled as 00:00 for the current day part
const BRANCH_NAMES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const TIME_RANGES = [
  '23:00 - 01:00', '01:00 - 03:00', '03:00 - 05:00', '05:00 - 07:00', 
  '07:00 - 09:00', '09:00 - 11:00', '11:00 - 13:00', '13:00 - 15:00',
  '15:00 - 17:00', '17:00 - 19:00', '19:00 - 21:00', '21:00 - 23:00'
];

/**
 * Returns the 12 Shichen breakdown for the given date.
 */
export const getDailySchedule = (currentSelectedDate: Date): DailyScheduleItem[] => {
  const schedule: DailyScheduleItem[] = [];
  
  // Set to midnight of the selected date
  const baseDate = new Date(currentSelectedDate);
  baseDate.setHours(0, 0, 0, 0);

  // Current actual time for highlighting
  const now = new Date();
  const isToday = baseDate.toDateString() === now.toDateString();
  const currentHour = now.getHours();

  for (let i = 0; i < 12; i++) {
    // We construct a specific time for each double-hour (Shichen)
    // i=0 -> Zi (00:00), i=1 -> Chou (02:00), etc.
    const hour = i * 2;
    
    // Create a time point in the middle of the slot to ensure correct calculation
    // Zi is special: 23:00 previous day to 01:00 current day.
    // If we pass 00:05, it counts as Zi of the current day.
    // calculateLingGui handles 23:00 as next day.
    
    const queryDate = new Date(baseDate);
    queryDate.setHours(hour, 5, 0, 0); // 5 minutes past the hour

    const analysis = calculateLingGui(queryDate);
    
    // Check if this is the "current" slot
    let isCurrent = false;
    if (isToday) {
      if (i === 0) {
        // Zi covers 23:00 (prev) to 01:00.
        // But since we are looking at 'today', visually it matches 00:00-01:00 AND 23:00-00:00 of prev night?
        // Let's stick to standard mapping:
        // Zi: 23-1. If now is 00:30, it's Zi. If now is 23:30, it's technically Zi of *next* day.
        // For simple UI highlighting: 
        isCurrent = (currentHour === 0 || (currentHour === 23 && false)); // 23 belongs to next day slot usually
      } else {
        // Chou (1): 1-3. e.g. 1 or 2
        // Yin (2): 3-5. e.g. 3 or 4
        // Formula: currentHour >= (i*2 - 1) && currentHour < (i*2 + 1)
        const startH = (i * 2) - 1;
        const endH = (i * 2) + 1;
        if (currentHour >= startH && currentHour < endH) {
          isCurrent = true;
        }
      }
      
      // Special case for Zi (Index 0) covering 00:00-01:00.
      if (i === 0 && currentHour === 0) isCurrent = true;
      
      // Special case for Late Zi (technically next day, but sometimes displayed at bottom?)
      // We only list 0 to 11 (Zi to Hai).
      // If user is at 23:30, they are technically in the NEXT day's Zi.
    }

    // Special labeling for Zi: usually defined as 23:00-01:00
    // But index 0 (00:00) is the Early Zi.
    // The previous day's 23:00 merged into this?
    // Let's just use standard labels.
    
    schedule.push({
      timeRange: TIME_RANGES[i],
      branchName: BRANCH_NAMES[i],
      startTime: queryDate,
      analysis,
      isCurrent
    });
  }

  return schedule;
};

const formatICSDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const hour = date.getHours().toString().padStart(2, '0');
  const minute = date.getMinutes().toString().padStart(2, '0');
  const second = date.getSeconds().toString().padStart(2, '0');
  return `${year}${month}${day}T${hour}${minute}${second}`;
};

export const generateMonthICS = (year: number, month: number): string => {
  const events: string[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let d = 1; d <= daysInMonth; d++) {
    const currentDay = new Date(year, month, d);
    const dailyItems = getDailySchedule(currentDay);

    dailyItems.forEach((item, index) => {
      const eventStart = new Date(currentDay);
      const eventEnd = new Date(currentDay);

      if (index === 0) {
        // Zi: 00:00 to 01:00
        eventStart.setHours(0, 0, 0, 0);
        eventEnd.setHours(1, 0, 0, 0);
      } else {
         // Index 1 (Chou) starts at 1:00 (since 2*1 - 1 = 1)
         const startHour = (index * 2) - 1;
         const endHour = startHour + 2;
         eventStart.setHours(startHour, 0, 0, 0);
         eventEnd.setHours(endHour, 0, 0, 0);
      }

      const { analysis } = item;
      const summary = `[靈龜八法] ${analysis.acupoint.name} (${analysis.acupoint.gua})`;
      let description = `時辰: ${item.branchName}時 (${item.timeRange})\\n`;
      description += `干支: ${analysis.detail.hourStem}${analysis.detail.hourBranch}\\n`;
      description += `開穴: ${analysis.acupoint.name} (${analysis.acupoint.meridian})\\n`;
      if (analysis.pairedAcupoint) {
        description += `配穴: ${analysis.pairedAcupoint.name}\\n`;
      }
      if (analysis.symptoms) {
        description += `主治: ${analysis.symptoms}\\n`;
      }
      
      events.push(
        'BEGIN:VEVENT',
        `DTSTART:${formatICSDate(eventStart)}`,
        `DTEND:${formatICSDate(eventEnd)}`,
        `SUMMARY:${summary}`,
        `DESCRIPTION:${description}`,
        'END:VEVENT'
      );
    });
  }

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LingGuiBaFa//Traditional Acupuncture Calculator//TW',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...events,
    'END:VCALENDAR'
  ].join('\r\n');
};