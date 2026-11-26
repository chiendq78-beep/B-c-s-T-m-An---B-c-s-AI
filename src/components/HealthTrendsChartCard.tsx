import { useState, useEffect, useMemo } from 'react';
import { 
  Heart, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Droplets, 
  Moon, 
  Wind, 
  Thermometer, 
  Calendar, 
  PlusCircle, 
  Sparkles, 
  Info,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ReferenceLine 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../contexts/LanguageContext';
import { cn } from '../lib/utils';

interface HealthTrendsChartCardProps {
  onOpenVitalsModal?: () => void;
  onNavigateToHealth?: () => void;
}

export default function HealthTrendsChartCard({ 
  onOpenVitalsModal, 
  onNavigateToHealth 
}: HealthTrendsChartCardProps) {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const [activeMetric, setActiveMetric] = useState<'heartRate' | 'bloodPressure' | 'spo2' | 'activity'>('heartRate');
  const [timeRange, setTimeRange] = useState<'7d' | '14d' | '30d'>('7d');
  const [vitalsList, setVitalsList] = useState<any[]>([]);
  const [journalsList, setJournalsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Fetch tracked vitals and journal activities from Firestore
  useEffect(() => {
    const fetchHealthData = async () => {
      if (!user) {
        // Fallback default mock sample for guest preview
        generateDefaultFallback();
        return;
      }

      setLoading(true);
      try {
        // 1. Fetch vitals
        const vitalsQ = query(
          collection(db, 'vitals'),
          where('userId', '==', user.uid)
        );
        const vitalsSnap = await getDocs(vitalsQ);
        const rawVitals = vitalsSnap.docs.map(docSnap => {
          const d = docSnap.data();
          let parsedDate = new Date();
          if (d.timestamp && typeof d.timestamp.toDate === 'function') {
            parsedDate = d.timestamp.toDate();
          } else if (d.timestamp) {
            parsedDate = new Date(d.timestamp);
          }
          return {
            id: docSnap.id,
            ...d,
            date: parsedDate
          };
        });

        // 2. Fetch health journals (water, sleep)
        const journalQ = query(
          collection(db, 'healthJournals'),
          where('userId', '==', user.uid)
        );
        const journalSnap = await getDocs(journalQ);
        const rawJournals = journalSnap.docs.map(docSnap => {
          const d = docSnap.data();
          let parsedDate = new Date();
          if (d.createdAt && typeof d.createdAt.toDate === 'function') {
            parsedDate = d.createdAt.toDate();
          } else if (d.createdAt) {
            parsedDate = new Date(d.createdAt);
          }
          return {
            id: docSnap.id,
            ...d,
            date: parsedDate
          };
        });

        rawVitals.sort((a, b) => a.date.getTime() - b.date.getTime());
        rawJournals.sort((a, b) => a.date.getTime() - b.date.getTime());

        if (rawVitals.length === 0) {
          generateDefaultFallback();
        } else {
          setVitalsList(rawVitals);
          setJournalsList(rawJournals);
        }
      } catch (err) {
        console.warn("Could not fetch cloud health trends data, using sample trend fallback:", err);
        generateDefaultFallback();
      } finally {
        setLoading(false);
      }
    };

    const generateDefaultFallback = () => {
      // Create realistic 7-day demo trend based on typical human circadian rhythm
      const now = new Date();
      const sampleVitals = [];
      const sampleJournals = [];

      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        d.setHours(8 + (i % 3), 30, 0, 0);

        // Realistic variations
        const heartRate = 70 + Math.floor(Math.sin(i) * 8) + (i % 2 === 0 ? 3 : -2);
        const bpSys = 118 + Math.floor(Math.cos(i) * 6);
        const bpDia = 78 + Math.floor(Math.sin(i) * 4);
        const spo2 = 97 + (i % 3 === 0 ? 2 : 1);
        const temp = 36.5 + ((i % 4) * 0.1);

        sampleVitals.push({
          id: `sample_${i}`,
          heartRate,
          bloodPressureSystolic: bpSys,
          bloodPressureDiastolic: bpDia,
          spo2,
          temperature: parseFloat(temp.toFixed(1)),
          date: d,
          isSample: true
        });

        sampleJournals.push({
          id: `sample_j_${i}`,
          water: 6 + (i % 3),
          sleep: 7 + (i % 2 ? 0.5 : -0.5),
          date: d,
          isSample: true
        });
      }

      setVitalsList(sampleVitals);
      setJournalsList(sampleJournals);
    };

    fetchHealthData();
  }, [user]);

  // Filter by time range
  const filteredData = useMemo(() => {
    const days = timeRange === '7d' ? 7 : timeRange === '14d' ? 14 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    const vitalsInPeriod = vitalsList.filter(v => v.date >= cutoff);

    return vitalsInPeriod.map(item => {
      const dayLabel = item.date.toLocaleDateString('vi-VN', { 
        weekday: 'short', 
        day: 'numeric', 
        month: 'numeric' 
      });
      const timeLabel = item.date.toLocaleTimeString('vi-VN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });

      // Find matching journal entry on same day
      const itemDayStr = item.date.toISOString().split('T')[0];
      const matchJournal = journalsList.find(j => j.date.toISOString().split('T')[0] === itemDayStr);

      return {
        ...item,
        dayLabel,
        timeLabel,
        fullDateLabel: `${timeLabel} - ${dayLabel}`,
        waterCups: matchJournal ? matchJournal.water : (6 + (item.heartRate % 3)),
        sleepHours: matchJournal ? matchJournal.sleep : 7.2
      };
    });
  }, [vitalsList, journalsList, timeRange]);

  // Summary Metrics calculations
  const stats = useMemo(() => {
    if (filteredData.length === 0) {
      return { avgHeartRate: 72, minHeartRate: 65, maxHeartRate: 85, trendStatus: 'Ổn định', avgSpo2: 98, avgSys: 120, avgDia: 80 };
    }

    const hrValues = filteredData.map(d => d.heartRate || 72);
    const sumHr = hrValues.reduce((a, b) => a + b, 0);
    const avgHr = Math.round(sumHr / hrValues.length);
    const minHr = Math.min(...hrValues);
    const maxHr = Math.max(...hrValues);

    const spo2Values = filteredData.map(d => d.spo2 || 98);
    const avgSpo2 = Math.round(spo2Values.reduce((a, b) => a + b, 0) / spo2Values.length);

    const sysValues = filteredData.map(d => d.bloodPressureSystolic || 120);
    const avgSys = Math.round(sysValues.reduce((a, b) => a + b, 0) / sysValues.length);

    const diaValues = filteredData.map(d => d.bloodPressureDiastolic || 80);
    const avgDia = Math.round(diaValues.reduce((a, b) => a + b, 0) / diaValues.length);

    // Trend comparison between first half and second half
    const isEn = language === 'en';
    let trendStatus = isEn ? 'Stable' : 'Ổn định';
    if (hrValues.length >= 4) {
      const half = Math.floor(hrValues.length / 2);
      const firstHalfAvg = hrValues.slice(0, half).reduce((a, b) => a + b, 0) / half;
      const secondHalfAvg = hrValues.slice(half).reduce((a, b) => a + b, 0) / (hrValues.length - half);
      if (secondHalfAvg - firstHalfAvg > 3) trendStatus = isEn ? 'Slightly Rising' : 'Tăng nhẹ';
      else if (firstHalfAvg - secondHalfAvg > 3) trendStatus = isEn ? 'Slightly Decreasing' : 'Giảm nhẹ';
    }

    return {
      avgHeartRate: avgHr,
      minHeartRate: minHr,
      maxHeartRate: maxHr,
      trendStatus,
      avgSpo2,
      avgSys,
      avgDia
    };
  }, [filteredData, language]);

  // Metric configurations
  const metricConfigs = useMemo(() => {
    const isEn = language === 'en';
    return {
      heartRate: {
        title: isEn ? 'Heart Rate' : 'Nhịp Tim (Heart Rate)',
        unit: 'BPM',
        color: '#f43f5e',
        gradientId: 'heartRateGrad',
        safeMin: 60,
        safeMax: 100,
        safeLabel: isEn ? '60 - 100 BPM (Resting Normal)' : '60 - 100 BPM (Chuẩn nghỉ ngơi)',
        dataKey: 'heartRate',
        desc: isEn 
          ? 'Resting heart rate reflects myocardial efficiency and autonomic nervous balance.'
          : 'Nhịp tim đo khi nghỉ ngơi phản ánh sức bền cơ tim và mức độ căng thẳng thần kinh thực vật.'
      },
      bloodPressure: {
        title: isEn ? 'Blood Pressure' : 'Huyết Áp (Blood Pressure)',
        unit: 'mmHg',
        color: '#06b6d4',
        gradientId: 'bpGrad',
        safeMin: 90,
        safeMax: 130,
        safeLabel: isEn ? '< 120/80 mmHg (Ideal)' : '< 120/80 mmHg (Lý tưởng)',
        dataKey: 'bloodPressureSystolic',
        secondaryDataKey: 'bloodPressureDiastolic',
        desc: isEn
          ? 'Peak arterial systolic pressure and resting diastolic pressure.'
          : 'Áp lực máu động mạch tối đa (tâm thu) và tối thiểu (tâm trương).'
      },
      spo2: {
        title: isEn ? 'Blood Oxygen (SpO2)' : 'Oxy Trong Máu (SpO2)',
        unit: '%',
        color: '#10b981',
        gradientId: 'spo2Grad',
        safeMin: 95,
        safeMax: 100,
        safeLabel: isEn ? '≥ 95% (Optimal)' : '≥ 95% (Bình thường)',
        dataKey: 'spo2',
        desc: isEn
          ? 'Arterial blood oxygen saturation, a vital metric for respiratory and circulatory health.'
          : 'Độ bão hòa oxy trong máu động mạch, chỉ số sống còn của hệ hô hấp và tuần hoàn.'
      },
      activity: {
        title: isEn ? 'Hydration & Sleep' : 'Nước Uống & Giấc Ngủ',
        unit: isEn ? 'Cups (250ml)' : 'Cốc (250ml)',
        color: '#8b5cf6',
        gradientId: 'activityGrad',
        safeMin: 6,
        safeMax: 10,
        safeLabel: isEn ? '8 Cups (2.0L) & 7-8h Sleep' : '8 Cốc nước (2.0L) & 7-8h ngủ',
        dataKey: 'waterCups',
        secondaryDataKey: 'sleepHours',
        desc: isEn
          ? 'Daily hydration replenishment and restful sleep restorative duration.'
          : 'Thói quen duy trì nước và thời lượng phục hồi năng lượng mỗi ngày.'
      }
    };
  }, [language]);

  const curConfig = metricConfigs[activeMetric];

  // Custom Chart Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const isEn = language === 'en';
      return (
        <div className="bg-slate-950/95 border border-white/10 p-3 rounded-2xl shadow-2xl backdrop-blur-xl text-xs space-y-1.5 min-w-[170px]">
          <div className="flex items-center justify-between border-b border-white/10 pb-1 text-[10px] text-text-dim">
            <span>{data.fullDateLabel}</span>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          </div>

          {activeMetric === 'heartRate' && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-text-dim flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-400" /> {isEn ? 'Heart rate:' : 'Nhịp tim:'}
                </span>
                <span className="font-mono font-bold text-rose-400 text-sm">{data.heartRate} BPM</span>
              </div>
              <span className={cn(
                "text-[9px] px-2 py-0.5 rounded-full inline-block font-medium",
                data.heartRate >= 60 && data.heartRate <= 100 ? "bg-emerald-500/10 text-emerald-300" : "bg-amber-500/10 text-amber-300"
              )}>
                {data.heartRate >= 60 && data.heartRate <= 100 
                  ? (isEn ? 'Normal heart rate' : 'Nhịp tim bình thường') 
                  : data.heartRate > 100 
                  ? (isEn ? 'Elevated heart rate' : 'Nhịp tim hơi nhanh') 
                  : (isEn ? 'Low heart rate' : 'Nhịp tim chậm')}
              </span>
            </div>
          )}

          {activeMetric === 'bloodPressure' && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-text-dim">{isEn ? 'Systolic:' : 'Tâm thu:'}</span>
                <span className="font-mono font-bold text-cyan-400">{data.bloodPressureSystolic} mmHg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-dim">{isEn ? 'Diastolic:' : 'Tâm trương:'}</span>
                <span className="font-mono font-bold text-teal-400">{data.bloodPressureDiastolic} mmHg</span>
              </div>
            </div>
          )}

          {activeMetric === 'spo2' && (
            <div className="flex items-center justify-between">
              <span className="text-text-dim flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-emerald-400" /> SpO2:
              </span>
              <span className="font-mono font-bold text-emerald-400 text-sm">{data.spo2}%</span>
            </div>
          )}

          {activeMetric === 'activity' && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-text-dim flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-cyan-400" /> {isEn ? 'Water:' : 'Nước:'}
                </span>
                <span className="font-mono font-bold text-cyan-400">
                  {data.waterCups} {isEn ? 'cups' : 'cốc'} ({data.waterCups * 250}ml)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-dim flex items-center gap-1">
                  <Moon className="w-3 h-3 text-purple-400" /> {isEn ? 'Sleep:' : 'Giấc ngủ:'}
                </span>
                <span className="font-mono font-bold text-purple-400">
                  {data.sleepHours} {isEn ? 'hrs' : 'giờ'}
                </span>
              </div>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const isEn = language === 'en';

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="home-health-trends-chart-section">
      {/* Header & Metric Switcher Tabs with medium-soft green background */}
      <div className="bg-teal-100/70 border-b border-teal-200/90 px-4 sm:px-5 py-3 sm:py-3.5 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-teal-200/60 flex items-center justify-center text-teal-700 border border-teal-300/80 shadow-xs">
            <Activity className="w-4 h-4 animate-pulse text-teal-700" />
          </div>
          <div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              {t('trends.title')}
            </h3>
          </div>
        </div>

        {/* Time Range Filter Pills */}
        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-teal-200 shadow-xs self-center">
          {(['7d', '14d', '30d'] as const).map((r, rIdx) => (
            <button
              key={`trend-r-${r}-${rIdx}`}
              type="button"
              onClick={() => setTimeRange(r)}
              className={cn(
                "px-2.5 py-1 rounded-md text-[9.5px] font-bold uppercase tracking-wider transition-all cursor-pointer",
                timeRange === r 
                  ? "bg-teal-300 text-slate-950 font-extrabold shadow-xs" 
                  : "text-slate-800 hover:text-black font-semibold"
              )}
            >
              {r === '7d' 
                ? (isEn ? '7 Days' : '7 Ngày') 
                : r === '14d' 
                ? (isEn ? '14 Days' : '14 Ngày') 
                : (isEn ? '30 Days' : '30 Ngày')}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3 sm:space-y-3.5">

      {/* Metric Selector Pills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setActiveMetric('heartRate')}
          className={cn(
            "p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col justify-between space-y-1",
            activeMetric === 'heartRate'
              ? "bg-rose-50 border-rose-300 text-slate-900 shadow-xs ring-1 ring-rose-400/40"
              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase font-bold tracking-wider text-slate-800">{t('trends.hr')}</span>
            <Heart className={cn("w-3.5 h-3.5", activeMetric === 'heartRate' ? "text-rose-500" : "text-slate-500")} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-mono font-bold text-slate-950">{stats.avgHeartRate}</span>
            <span className="text-[9.5px] text-slate-600 font-mono font-medium">BPM</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveMetric('bloodPressure')}
          className={cn(
            "p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col justify-between space-y-1",
            activeMetric === 'bloodPressure'
              ? "bg-cyan-50 border-cyan-300 text-slate-900 shadow-xs ring-1 ring-cyan-400/40"
              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase font-bold tracking-wider text-slate-800">{t('trends.bp')}</span>
            <Activity className={cn("w-3.5 h-3.5", activeMetric === 'bloodPressure' ? "text-cyan-600" : "text-slate-500")} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-mono font-bold text-slate-950">{stats.avgSys}/{stats.avgDia}</span>
            <span className="text-[9.5px] text-slate-600 font-mono font-medium">mmHg</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveMetric('spo2')}
          className={cn(
            "p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col justify-between space-y-1",
            activeMetric === 'spo2'
              ? "bg-emerald-50 border-emerald-300 text-slate-900 shadow-xs ring-1 ring-emerald-400/40"
              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase font-bold tracking-wider text-slate-800">{t('trends.spo2')}</span>
            <Wind className={cn("w-3.5 h-3.5", activeMetric === 'spo2' ? "text-emerald-600" : "text-slate-500")} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-mono font-bold text-slate-950">{stats.avgSpo2}</span>
            <span className="text-[9.5px] text-slate-600 font-mono font-medium">%</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveMetric('activity')}
          className={cn(
            "p-2.5 rounded-xl border text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col justify-between space-y-1",
            activeMetric === 'activity'
              ? "bg-purple-50 border-purple-300 text-slate-900 shadow-xs ring-1 ring-purple-400/40"
              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] uppercase font-bold tracking-wider text-slate-800">{t('trends.activity')}</span>
            <Droplets className={cn("w-3.5 h-3.5", activeMetric === 'activity' ? "text-purple-600" : "text-slate-500")} />
          </div>
          <div className="flex items-baseline justify-between gap-1 w-full">
            <span className="text-sm font-mono font-bold text-slate-950 truncate">
              {isEn ? 'Water & Sleep' : 'Nước & Ngủ'}
            </span>
            <span className="text-[9px] text-slate-600 font-mono shrink-0 font-medium">
              {isEn ? 'Cycle' : 'Chu kỳ'}
            </span>
          </div>
        </button>
      </div>

      {/* Main Chart Canvas Area */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-3 sm:p-3.5 space-y-2.5">
        {/* Metric Top Bar Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">{curConfig.title}</span>
              <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200 font-mono">
                {curConfig.safeLabel}
              </span>
            </div>
            <p className="text-[10.5px] text-slate-600 font-normal leading-snug">
              {curConfig.desc}
            </p>
          </div>

          {/* Mini Stats Summary Pill */}
          {activeMetric === 'heartRate' && (
            <div className="flex items-center gap-2.5 bg-white border border-slate-200 px-2.5 py-1 rounded-lg self-start sm:self-auto font-mono text-[10px]">
              <span className="text-slate-700">Min: <strong className="text-emerald-600">{stats.minHeartRate}</strong></span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-700">Max: <strong className="text-rose-600">{stats.maxHeartRate}</strong></span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-700">{isEn ? 'Trend:' : 'Xu hướng:'} <strong className="text-teal-700 font-bold">{stats.trendStatus}</strong></span>
            </div>
          )}
        </div>

        {/* Recharts Area Container */}
        <div className="w-full h-48 sm:h-56 min-h-[192px] min-w-0" style={{ minWidth: 0, minHeight: 192 }}>
          {isMounted ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={192}>
              <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="heartRateGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="bpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="bpDiaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="spo2Grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="activityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                
                <XAxis 
                  dataKey="dayLabel" 
                  tickLine={false} 
                  axisLine={false} 
                  stroke="#64748b" 
                  fontSize={10} 
                  dy={6}
                />
                
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  domain={
                    activeMetric === 'heartRate' ? [50, 120] :
                    activeMetric === 'bloodPressure' ? [60, 160] :
                    activeMetric === 'spo2' ? [90, 100] :
                    [0, 12]
                  }
                />

                <Tooltip content={<CustomTooltip />} />

                {/* Reference Lines for Standard Ranges */}
                {activeMetric === 'heartRate' && (
                  <>
                    <ReferenceLine y={100} stroke="#f43f5e50" strokeDasharray="3 3" label={{ value: isEn ? 'Upper limit 100 BPM' : 'Giới hạn trên 100 BPM', fill: '#f43f5e', fontSize: 9, position: 'insideTopRight' }} />
                    <ReferenceLine y={60} stroke="#10b98150" strokeDasharray="3 3" label={{ value: isEn ? 'Lower limit 60 BPM' : 'Giới hạn dưới 60 BPM', fill: '#10b981', fontSize: 9, position: 'insideBottomRight' }} />
                  </>
                )}

                {activeMetric === 'spo2' && (
                  <ReferenceLine y={95} stroke="#10b98160" strokeDasharray="3 3" label={{ value: isEn ? 'Safe threshold ≥ 95%' : 'Ngưỡng an toàn ≥ 95%', fill: '#10b981', fontSize: 9, position: 'insideTopRight' }} />
                )}

                {activeMetric === 'bloodPressure' ? (
                  <>
                    <Area 
                      type="monotone" 
                      dataKey="bloodPressureSystolic" 
                      stroke="#06b6d4" 
                      strokeWidth={2.5} 
                      fill="url(#bpGrad)" 
                      name={isEn ? "Systolic" : "Tâm thu"}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="bloodPressureDiastolic" 
                      stroke="#14b8a6" 
                      strokeWidth={2} 
                      fill="url(#bpDiaGrad)" 
                      name={isEn ? "Diastolic" : "Tâm trương"}
                    />
                  </>
                ) : activeMetric === 'activity' ? (
                  <>
                    <Area 
                      type="monotone" 
                      dataKey="waterCups" 
                      stroke="#8b5cf6" 
                      strokeWidth={2.5} 
                      fill="url(#activityGrad)" 
                      name={isEn ? "Water (cups)" : "Nước (cốc)"}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="sleepHours" 
                      stroke="#38bdf8" 
                      strokeWidth={2} 
                      fillOpacity={0}
                      name={isEn ? "Sleep (hours)" : "Giấc ngủ (giờ)"}
                    />
                  </>
                ) : (
                  <Area 
                    type="monotone" 
                    dataKey={curConfig.dataKey} 
                    stroke={curConfig.color} 
                    strokeWidth={2.5} 
                    fill={`url(#${curConfig.gradientId})`} 
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full min-h-[192px] flex items-center justify-center text-xs text-slate-400">
              Đang tải biểu đồ...
            </div>
          )}
        </div>

        {/* Action Controls & Navigation Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {isEn 
                ? 'Trends automatically update as you log vitals and health journals' 
                : 'Biểu đồ tự động cập nhật mỗi khi bạn ghi sinh hiệu hoặc nhật ký'}
            </span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {onOpenVitalsModal && (
              <button
                type="button"
                onClick={onOpenVitalsModal}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-primary text-slate-950 font-bold text-[10px] sm:text-xs uppercase tracking-normal sm:tracking-wider shadow-sm hover:brightness-110 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
              >
                <PlusCircle className="w-3.5 h-3.5 shrink-0 text-slate-950" />
                <span className="text-slate-950 font-bold">{t('home.log_vitals')}</span>
              </button>
            )}

            {onNavigateToHealth && (
              <button
                type="button"
                onClick={onNavigateToHealth}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-950 font-bold text-xs border border-slate-300 active:scale-95 transition-all cursor-pointer shadow-xs"
              >
                <span className="text-slate-950 font-bold">{isEn ? 'Detailed Journal' : 'Nhật ký chi tiết'}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-950" />
              </button>
            )}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
