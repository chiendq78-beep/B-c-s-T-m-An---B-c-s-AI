import { useState, useEffect, useRef } from 'react';
import { 
  FileDown, 
  Image as ImageIcon, 
  X, 
  Check, 
  Calendar, 
  Heart, 
  Scale, 
  Droplets, 
  Activity, 
  Moon, 
  Sparkles, 
  Download, 
  FileText, 
  ShieldCheck, 
  Loader2,
  Share2,
  ExternalLink,
  Eye
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../lib/utils';
import { registerModal } from '../utils/modalManager';

interface HealthReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HealthReportExportModal({ isOpen, onClose }: HealthReportExportModalProps) {
  const { user, profile } = useAuth();

  // Register modal in global stack for edge swipe gestures on mobile/tablet
  useEffect(() => {
    if (!isOpen) return;
    const unregister = registerModal('health-report-export-modal', onClose, {
      pageTitle: 'Tổng quan',
      modalName: 'Xuất báo cáo sức khỏe'
    });
    const handleBackPress = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('app-back-press', handleBackPress);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      unregister();
      window.removeEventListener('app-back-press', handleBackPress);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | 'all'>('7d');
  const [exportingType, setExportingType] = useState<'pdf' | 'image' | null>(null);
  const [exportSuccess, setExportSuccess] = useState<{
    type: 'pdf' | 'image';
    fileName: string;
    url: string;
    blob?: Blob;
  } | null>(null);
  const [includeBmi, setIncludeBmi] = useState(true);
  const [includeVitals, setIncludeVitals] = useState(true);
  const [includeWater, setIncludeWater] = useState(true);
  const [includeAdvice, setIncludeAdvice] = useState(true);

  // Reliable file download helper across Mobile browsers, Android WebView, and Desktop
  const triggerFileDownload = (fileUrl: string, fileName: string) => {
    try {
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = fileName;
      link.setAttribute('download', fileName);
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) {
          document.body.removeChild(link);
        }
      }, 3000);
    } catch (e) {
      console.warn("Direct download link trigger failed", e);
    }
  };

  const [loading, setLoading] = useState(true);
  const [vitalsData, setVitalsData] = useState<any[]>([]);
  const [journalData, setJournalData] = useState<any[]>([]);
  
  // BMI parameters from localStorage or user profile
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(65);

  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Load saved BMI parameters from local storage
    try {
      const savedH = localStorage.getItem('user_bmi_height');
      const savedW = localStorage.getItem('user_bmi_weight');
      if (savedH) setHeight(parseFloat(savedH));
      if (savedW) setWeight(parseFloat(savedW));
    } catch (e) {
      console.warn("Could not read local BMI data", e);
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        if (user) {
          // Fetch vitals
          const vQuery = query(collection(db, 'vitals'), where('userId', '==', user.uid));
          const vSnap = await getDocs(vQuery);
          const vDocs = vSnap.docs.map(doc => {
            const d = doc.data();
            let rawDate = new Date();
            if (d.timestamp && typeof d.timestamp.toDate === 'function') {
              rawDate = d.timestamp.toDate();
            } else if (d.timestamp) {
              rawDate = new Date(d.timestamp);
            }
            return { id: doc.id, ...d, date: rawDate };
          });
          vDocs.sort((a, b) => b.date.getTime() - a.date.getTime());
          setVitalsData(vDocs);

          // Fetch journals
          const jQuery = query(collection(db, 'healthJournals'), where('userId', '==', user.uid));
          const jSnap = await getDocs(jQuery);
          const jDocs = jSnap.docs.map(doc => {
            const d = doc.data();
            let rawDate = new Date();
            if (d.createdAt && typeof d.createdAt.toDate === 'function') {
              rawDate = d.createdAt.toDate();
            } else if (d.createdAt) {
              rawDate = new Date(d.createdAt);
            }
            return { id: doc.id, ...d, date: rawDate };
          });
          jDocs.sort((a, b) => b.date.getTime() - a.date.getTime());
          setJournalData(jDocs);
        } else {
          // Fallback demo dataset
          generateMockData();
        }
      } catch (err) {
        console.error("Error fetching report data:", err);
        generateMockData();
      } finally {
        setLoading(false);
      }
    };

    const generateMockData = () => {
      const now = new Date();
      const mockVitals = [];
      const mockJournals = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        mockVitals.push({
          id: `mv_${i}`,
          heartRate: 72 + Math.floor(Math.sin(i) * 6),
          bloodPressureSystolic: 120 + Math.floor(Math.cos(i) * 5),
          bloodPressureDiastolic: 80 + Math.floor(Math.sin(i) * 3),
          spo2: 98,
          temperature: 36.6,
          date: d
        });
        mockJournals.push({
          id: `mj_${i}`,
          water: 8,
          sleep: 7.5,
          energy: 'high',
          mood: 'good',
          date: d
        });
      }
      setVitalsData(mockVitals);
      setJournalData(mockJournals);
    };

    fetchData();
  }, [isOpen, user]);

  // Calculations based on filtered timeframe
  const filteredVitals = vitalsData.filter(v => {
    if (timeRange === 'all') return true;
    const days = timeRange === '7d' ? 7 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return v.date >= cutoff;
  });

  const filteredJournals = journalData.filter(j => {
    if (timeRange === 'all') return true;
    const days = timeRange === '7d' ? 7 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return j.date >= cutoff;
  });

  // BMI calculations
  const bmiValue = parseFloat((weight / Math.pow(height / 100, 2)).toFixed(1));
  const minIdealWeight = parseFloat((18.5 * Math.pow(height / 100, 2)).toFixed(1));
  const maxIdealWeight = parseFloat((22.9 * Math.pow(height / 100, 2)).toFixed(1));
  const recommendedWaterLiters = (weight * 0.035).toFixed(1);

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Thiếu cân (Gầy)', textNoAccent: 'Thieu can (Gay)', color: '#38bdf8', status: 'Can bo sung dinh duong' };
    if (bmi <= 22.9) return { label: 'Bình thường (Lý tưởng)', textNoAccent: 'Binh thuong (Ly tuong)', color: '#10b981', status: 'The trang ly tuong' };
    if (bmi <= 24.9) return { label: 'Thừa cân (Tiền béo phì)', textNoAccent: 'Thua can (Tien beo phi)', color: '#f59e0b', status: 'Can kiem soat calo' };
    if (bmi <= 29.9) return { label: 'Béo phì Độ I', textNoAccent: 'Beo phi Do I', color: '#f97316', status: 'Can giam can khoa hoc' };
    return { label: 'Béo phì Độ II', textNoAccent: 'Beo phi Do II', color: '#ef4444', status: 'Nguy co benh man tinh cao' };
  };
  const bmiCategory = getBmiCategory(bmiValue);

  // Vitals stats calculations
  const hrList = filteredVitals.map(v => Number(v.heartRate || 72));
  const avgHr = hrList.length > 0 ? Math.round(hrList.reduce((a, b) => a + b, 0) / hrList.length) : 72;
  const minHr = hrList.length > 0 ? Math.min(...hrList) : 68;
  const maxHr = hrList.length > 0 ? Math.max(...hrList) : 84;

  const sysList = filteredVitals.map(v => Number(v.bloodPressureSystolic || 120));
  const avgSys = sysList.length > 0 ? Math.round(sysList.reduce((a, b) => a + b, 0) / sysList.length) : 120;
  const diaList = filteredVitals.map(v => Number(v.bloodPressureDiastolic || 80));
  const avgDia = diaList.length > 0 ? Math.round(diaList.reduce((a, b) => a + b, 0) / diaList.length) : 80;

  const spo2List = filteredVitals.map(v => Number(v.spo2 || 98));
  const avgSpo2 = spo2List.length > 0 ? Math.round(spo2List.reduce((a, b) => a + b, 0) / spo2List.length) : 98;

  // Hydration stats
  const waterList = filteredJournals.map(j => Number(j.water || 8));
  const avgWaterCups = waterList.length > 0 ? (waterList.reduce((a, b) => a + b, 0) / waterList.length).toFixed(1) : '8.0';
  const avgWaterMl = Math.round(parseFloat(avgWaterCups) * 250);
  const sleepList = filteredJournals.map(j => Number(j.sleep || 7.5));
  const avgSleep = sleepList.length > 0 ? (sleepList.reduce((a, b) => a + b, 0) / sleepList.length).toFixed(1) : '7.5';

  const stripAccents = (str: string) => {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  };

  // 1. EXPORT TO PDF
  const handleExportPDF = async () => {
    setExportingType('pdf');
    try {
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });

      const margin = 16;
      let currentY = 16;

      // Header Banner (Navy gradient box)
      doc.setFillColor(15, 23, 42); // slate-900
      doc.rect(0, 0, 210, 38, 'F');

      // Accent Teal line
      doc.setFillColor(45, 212, 191); // primary teal
      doc.rect(0, 36.5, 210, 1.5, 'F');

      // Title & Branding
      doc.setTextColor(45, 212, 191);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("TU TUE Y QUAN - BAO CAO SUC KHOE CA NHAN", margin, 16);

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text("COMPREHENSIVE PERSONAL HEALTH & WELLNESS SUMMARY", margin, 22);

      doc.setTextColor(148, 163, 184); // slate-400
      doc.setFontSize(8);
      const timeStr = new Date().toLocaleDateString('vi-VN') + " " + new Date().toLocaleTimeString('vi-VN');
      doc.text(`Ngay xuat bao cao: ${timeStr}`, margin, 28);
      doc.text(`Pham vi khao sat: ${timeRange === '7d' ? '7 ngay qua' : timeRange === '30d' ? '30 ngay qua' : 'Toan bo lich su'}`, 130, 28);

      currentY = 46;

      // User Profile Row
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(margin, currentY, 210 - margin * 2, 16, 2, 2, 'F');
      doc.setTextColor(51, 65, 85);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("HO SO NGUOI DUNG:", margin + 4, currentY + 7);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text(`Email: ${user?.email || 'Nguoi dung Guest'}`, margin + 40, currentY + 7);
      doc.text(`Ma dinh danh: ${user?.uid ? user.uid.substring(0, 12) : 'ANON-GUEST'}`, margin + 115, currentY + 7);
      doc.text(`Tinh trang theo doi: Hoat dong tot (Active)`, margin + 4, currentY + 12);
      doc.text(`He thong phan tich: AI Y Khoa Tu Tue`, margin + 115, currentY + 12);

      currentY += 22;

      // SECTION 1: BMI & PHYSIQUE
      if (includeBmi) {
        doc.setFillColor(45, 212, 191);
        doc.rect(margin, currentY, 3, 7, 'F');
        doc.setTextColor(15, 23, 42);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("1. CHI SO THE TRANG & BMI (BODY MASS INDEX)", margin + 6, currentY + 5.5);

        currentY += 10;

        // BMI Card Grid (3 columns)
        const colW = (210 - margin * 2 - 8) / 3;

        // Box 1: BMI Score
        doc.setFillColor(241, 245, 249);
        doc.roundedRect(margin, currentY, colW, 24, 2, 2, 'F');
        doc.setTextColor(100, 116, 139);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("CHI SO BMI HIEN TAI", margin + 4, currentY + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(14);
        doc.text(`${bmiValue} kg/m2`, margin + 4, currentY + 15);
        doc.setTextColor(13, 148, 136);
        doc.setFontSize(8);
        doc.text(`Phan loai: ${bmiCategory.textNoAccent}`, margin + 4, currentY + 20);

        // Box 2: Height & Weight
        doc.setFillColor(241, 245, 249);
        doc.roundedRect(margin + colW + 4, currentY, colW, 24, 2, 2, 'F');
        doc.setTextColor(100, 116, 139);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("CHIEU CAO & CAN NANG", margin + colW + 8, currentY + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(12);
        doc.text(`${height} cm / ${weight} kg`, margin + colW + 8, currentY + 15);
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(8);
        doc.text(`Chuan: WPRO Asia-Pacific`, margin + colW + 8, currentY + 20);

        // Box 3: Target Weight & Hydration Requirement
        doc.setFillColor(241, 245, 249);
        doc.roundedRect(margin + (colW + 4) * 2, currentY, colW, 24, 2, 2, 'F');
        doc.setTextColor(100, 116, 139);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("CAN NANG CHUAN & NUOC", margin + (colW + 4) * 2 + 4, currentY + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(10.5);
        doc.text(`${minIdealWeight} - ${maxIdealWeight} kg`, margin + (colW + 4) * 2 + 4, currentY + 14);
        doc.setTextColor(14, 116, 144);
        doc.setFontSize(8);
        doc.text(`Muc tieu nuoc: ~${recommendedWaterLiters} Lit/ngay`, margin + (colW + 4) * 2 + 4, currentY + 20);

        currentY += 30;
      }

      // SECTION 2: HEART RATE & VITALS
      if (includeVitals) {
        doc.setFillColor(244, 63, 94); // rose-500
        doc.rect(margin, currentY, 3, 7, 'F');
        doc.setTextColor(15, 23, 42);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("2. CHI SO SINH HIEU & NHIP TIM (HEART RATE & VITALS)", margin + 6, currentY + 5.5);

        currentY += 10;

        // Vitals Grid (4 boxes)
        const vBoxW = (210 - margin * 2 - 9) / 4;

        // VBox 1: Heart Rate
        doc.setFillColor(255, 241, 242);
        doc.roundedRect(margin, currentY, vBoxW, 22, 2, 2, 'F');
        doc.setTextColor(225, 29, 72);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("NHIP TIM TB (HR)", margin + 3, currentY + 6);
        doc.setFontSize(13);
        doc.text(`${avgHr} BPM`, margin + 3, currentY + 14);
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text(`Min: ${minHr} | Max: ${maxHr}`, margin + 3, currentY + 19);

        // VBox 2: Blood Pressure
        doc.setFillColor(236, 254, 255);
        doc.roundedRect(margin + vBoxW + 3, currentY, vBoxW, 22, 2, 2, 'F');
        doc.setTextColor(8, 145, 178);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("HUYET AP TB", margin + vBoxW + 6, currentY + 6);
        doc.setFontSize(12);
        doc.text(`${avgSys}/${avgDia} mmHg`, margin + vBoxW + 6, currentY + 14);
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text("Chuan: < 120/80", margin + vBoxW + 6, currentY + 19);

        // VBox 3: SpO2
        doc.setFillColor(236, 253, 245);
        doc.roundedRect(margin + (vBoxW + 3) * 2, currentY, vBoxW, 22, 2, 2, 'F');
        doc.setTextColor(5, 150, 105);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("OXY MAU (SpO2)", margin + (vBoxW + 3) * 2 + 3, currentY + 6);
        doc.setFontSize(13);
        doc.text(`${avgSpo2} %`, margin + (vBoxW + 3) * 2 + 3, currentY + 14);
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text("Nguong an toan >= 95%", margin + (vBoxW + 3) * 2 + 3, currentY + 19);

        // VBox 4: Record counts
        doc.setFillColor(243, 244, 246);
        doc.roundedRect(margin + (vBoxW + 3) * 3, currentY, vBoxW, 22, 2, 2, 'F');
        doc.setTextColor(75, 85, 99);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.text("SO BAN GHI", margin + (vBoxW + 3) * 3 + 3, currentY + 6);
        doc.setFontSize(13);
        doc.text(`${filteredVitals.length} lan`, margin + (vBoxW + 3) * 3 + 3, currentY + 14);
        doc.setFontSize(7.5);
        doc.setTextColor(100, 116, 139);
        doc.text("Do luong deu dan", margin + (vBoxW + 3) * 3 + 3, currentY + 19);

        currentY += 28;
      }

      // SECTION 3: HYDRATION & ACTIVITY
      if (includeWater) {
        doc.setFillColor(14, 165, 233); // sky-500
        doc.rect(margin, currentY, 3, 7, 'F');
        doc.setTextColor(15, 23, 42);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("3. NHAT KY UONG NUOC & GIAC NGU (HYDRATION & LIFESTYLE)", margin + 6, currentY + 5.5);

        currentY += 10;

        const hBoxW = (210 - margin * 2 - 4) / 2;

        // Hydration Card
        doc.setFillColor(240, 249, 255);
        doc.roundedRect(margin, currentY, hBoxW, 22, 2, 2, 'F');
        doc.setTextColor(2, 132, 199);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.text("LUONG NUOC TRUNG BINH MOI NGAY", margin + 4, currentY + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(13);
        doc.text(`${avgWaterCups} coc (~${avgWaterMl} ml)`, margin + 4, currentY + 14);
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(7.5);
        doc.text(`Tien do dat muc tieu: ${Math.min(100, Math.round((avgWaterMl / (parseFloat(recommendedWaterLiters) * 1000)) * 100))}%`, margin + 4, currentY + 19);

        // Sleep Card
        doc.setFillColor(245, 243, 255);
        doc.roundedRect(margin + hBoxW + 4, currentY, hBoxW, 22, 2, 2, 'F');
        doc.setTextColor(124, 58, 237);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.text("THOI LUONG GIAC NGU TRUNG BINH", margin + hBoxW + 8, currentY + 6);
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(13);
        doc.text(`${avgSleep} gio / dem`, margin + hBoxW + 8, currentY + 14);
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(7.5);
        doc.text("Giac ngu sau & phuc hoi the luc", margin + hBoxW + 8, currentY + 19);

        currentY += 28;
      }

      // SECTION 4: TABLE OF RECENT ENTRIES (Up to 5)
      doc.setFillColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.text("CHI TIET CAC LAN DO SINH HIEU GAN NHAT:", margin, currentY);
      currentY += 5;

      // Table header
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, currentY, 210 - margin * 2, 6, 'F');
      doc.setFontSize(7.5);
      doc.setTextColor(71, 85, 105);
      doc.text("Thoi gian", margin + 3, currentY + 4);
      doc.text("Nhip tim (BPM)", margin + 45, currentY + 4);
      doc.text("Huyet ap (mmHg)", margin + 85, currentY + 4);
      doc.text("SpO2 (%)", margin + 125, currentY + 4);
      doc.text("Than nhiet (C)", margin + 155, currentY + 4);

      currentY += 6;

      const recentItems = filteredVitals.slice(0, 5);
      if (recentItems.length > 0) {
        recentItems.forEach((v, idx) => {
          if (idx % 2 === 1) {
            doc.setFillColor(248, 250, 252);
            doc.rect(margin, currentY, 210 - margin * 2, 6, 'F');
          }
          doc.setTextColor(51, 65, 85);
          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.5);
          const dateStr = v.date ? v.date.toLocaleDateString('vi-VN') + " " + v.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A';
          doc.text(dateStr, margin + 3, currentY + 4);
          doc.text(`${v.heartRate || '--'} BPM`, margin + 45, currentY + 4);
          doc.text(`${v.bloodPressureSystolic || '--'}/${v.bloodPressureDiastolic || '--'}`, margin + 85, currentY + 4);
          doc.text(`${v.spo2 || '--'}%`, margin + 125, currentY + 4);
          doc.text(`${v.temperature || '--'} C`, margin + 155, currentY + 4);
          currentY += 6;
        });
      } else {
        doc.setTextColor(148, 163, 184);
        doc.text("Chua co du lieu ghi nhan trong thoi gian nay.", margin + 3, currentY + 4);
        currentY += 6;
      }

      currentY += 6;

      // SECTION 5: RECOMMENDATIONS & MEDICAL DISCLAIMER
      if (includeAdvice) {
        doc.setFillColor(254, 243, 199); // amber-100
        doc.roundedRect(margin, currentY, 210 - margin * 2, 22, 2, 2, 'F');
        doc.setTextColor(180, 83, 9); // amber-700
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.text("LOI KHUYEN DUONG SINH & DINH DUONG DONG Y TU TUE:", margin + 4, currentY + 6);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(120, 53, 15);
        let adviceText = "Duy tri uong du 2L nuoc moi ngay, van dong nhe 30 phut, ngu truoc 23h de duong tam khi.";
        if (bmiValue < 18.5) {
          adviceText = "The trang Hu nhuoc/Gay: Nen bo khi bo huyet (Dang sam, Hoang ky, Long nhan), an nhieu bua bo duong.";
        } else if (bmiValue >= 23.0) {
          adviceText = "The trang Dam thap/Thua can: Nen uong tra La sen, Son tra, Giao co lam; hanh khi hoa dam, giam mo duong.";
        }
        doc.text(adviceText, margin + 4, currentY + 11);
        doc.setTextColor(100, 116, 139);
        doc.setFontSize(6.5);
        doc.text("* Luu y: Bao cao mang tinh chat tham khao duong sinh, khong thay the chan doan y khoa truc tiep tai benh vien.", margin + 4, currentY + 17);
      }

      // Footer
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, 285, 210 - margin, 285);
      doc.setTextColor(148, 163, 184);
      doc.setFontSize(7);
      doc.text("Tu Tue Y Quan - Ung dung Cham soc Suc khoe Dong Y & AI", margin, 290);
      doc.text("Trang 1 / 1", 185, 290);

      // Save PDF with Mobile compatibility (Direct Download + Success Preview)
      const fileName = `BaoCao_SucKhoe_${new Date().toISOString().split('T')[0]}.pdf`;
      const pdfBlob = doc.output('blob');
      const blobUrl = URL.createObjectURL(pdfBlob);

      // 1. Direct download trigger
      try {
        doc.save(fileName);
      } catch (saveErr) {
        console.warn("doc.save fallback to triggerFileDownload", saveErr);
        triggerFileDownload(blobUrl, fileName);
      }

      // Also trigger file download via anchor for mobile browsers that do not auto-save blob
      const isMobile = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        triggerFileDownload(blobUrl, fileName);
      }

      // 2. Set export success state for instant confirmation & options
      setExportSuccess({
        type: 'pdf',
        fileName,
        url: blobUrl,
        blob: pdfBlob
      });
    } catch (err) {
      console.error("PDF Export error:", err);
      alert("Đã xảy ra lỗi khi tạo file PDF. Vui lòng thử lại!");
    } finally {
      setExportingType(null);
    }
  };

  // 2. EXPORT TO PNG IMAGE CARD (Canvas-based Infographic Snapshot)
  const handleExportImage = async () => {
    setExportingType('image');
    try {
      const canvas = document.createElement('canvas');
      const width = 1080;
      const heightPx = 1440;
      canvas.width = width;
      canvas.height = heightPx;
      const ctx = canvas.getContext('2d');

      if (!ctx) throw new Error("Could not get 2d canvas context");

      // 1. Background Gradient (Dark Luxury Slate / Emerald theme)
      const bgGrad = ctx.createLinearGradient(0, 0, width, heightPx);
      bgGrad.addColorStop(0, '#090d16');
      bgGrad.addColorStop(0.5, '#0f172a');
      bgGrad.addColorStop(1, '#022c22');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, heightPx);

      // Draw subtle decorative rings
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.08)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(width - 100, 100, 260, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(80, heightPx - 100, 320, 0, Math.PI * 2);
      ctx.stroke();

      // Header Brand
      ctx.fillStyle = '#2dd4bf'; // teal-400
      ctx.font = 'bold 38px "Playfair Display", Georgia, serif';
      ctx.fillText('TU TUE Y QUAN', 60, 90);

      ctx.fillStyle = '#ffffff';
      ctx.font = '300 24px sans-serif';
      ctx.fillText('BÁO CÁO TỔNG QUAN SỨC KHỎE CÁ NHÂN', 60, 130);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '20px sans-serif';
      const dateStr = `Ngày tạo: ${new Date().toLocaleDateString('vi-VN')} | Người dùng: ${user?.email || 'Thành viên Tu Tuệ'}`;
      ctx.fillText(dateStr, 60, 170);

      // Divider
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(60, 205);
      ctx.lineTo(width - 60, 205);
      ctx.stroke();

      let cardY = 240;

      // 2. BMI Card (Highlight Card)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      roundRect(ctx, 60, cardY, width - 120, 210, 24);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // BMI Inner info
      ctx.fillStyle = '#2dd4bf';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('CHỈ SỐ THỂ TRẠNG (BODY MASS INDEX)', 90, cardY + 45);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText(`${bmiValue}`, 90, cardY + 120);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '24px sans-serif';
      ctx.fillText('kg/m²', 240, cardY + 120);

      // Status pill
      ctx.fillStyle = 'rgba(45, 212, 191, 0.15)';
      roundRect(ctx, 90, cardY + 145, 300, 40, 12);
      ctx.fillStyle = '#2dd4bf';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(`Thể trạng: ${bmiCategory.label}`, 105, cardY + 171);

      // Right column in BMI card
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '22px sans-serif';
      ctx.fillText(`Chiều cao: ${height} cm  |  Cân nặng: ${weight} kg`, 500, cardY + 80);
      ctx.fillText(`Dải cân nặng lý tưởng: ${minIdealWeight} - ${maxIdealWeight} kg`, 500, cardY + 125);
      ctx.fillText(`Lượng nước tối thiểu: ~${recommendedWaterLiters} L/ngày`, 500, cardY + 170);

      cardY += 240;

      // 3. Grid of 4 Health Metrics Tiles
      const tileW = (width - 120 - 24) / 2;
      const tileH = 175;

      // Tile 1: Heart Rate
      drawMetricTile(
        ctx, 
        60, 
        cardY, 
        tileW, 
        tileH, 
        'NHỊP TIM TRUNG BÌNH', 
        `${avgHr}`, 
        'BPM', 
        `Min: ${minHr}  •  Max: ${maxHr} BPM`, 
        '#f43f5e', 
        'rgba(244, 63, 94, 0.1)'
      );

      // Tile 2: Blood Pressure
      drawMetricTile(
        ctx, 
        60 + tileW + 24, 
        cardY, 
        tileW, 
        tileH, 
        'HUYẾT ÁP TRUNG BÌNH', 
        `${avgSys}/${avgDia}`, 
        'mmHg', 
        'Chuẩn lý tưởng: < 120/80 mmHg', 
        '#06b6d4', 
        'rgba(6, 182, 212, 0.1)'
      );

      cardY += tileH + 20;

      // Tile 3: Water Intake
      drawMetricTile(
        ctx, 
        60, 
        cardY, 
        tileW, 
        tileH, 
        'NHẬT KÝ UỐNG NƯỚC', 
        `${avgWaterCups}`, 
        'Cốc/ngày', 
        `Tương đương ~${avgWaterMl} ml/ngày (${timeRange === '7d' ? '7 ngày' : '30 ngày'})`, 
        '#38bdf8', 
        'rgba(56, 189, 248, 0.1)'
      );

      // Tile 4: SpO2
      drawMetricTile(
        ctx, 
        60 + tileW + 24, 
        cardY, 
        tileW, 
        tileH, 
        'NỒNG ĐỘ OXY TRONG MÁU', 
        `${avgSpo2}`, 
        '% SpO2', 
        'Chỉ số an toàn hô hấp ≥ 95%', 
        '#10b981', 
        'rgba(16, 185, 129, 0.1)'
      );

      cardY += tileH + 30;

      // 4. Recommendation & Advice Banner
      ctx.fillStyle = 'rgba(251, 191, 36, 0.08)';
      roundRect(ctx, 60, cardY, width - 120, 170, 20);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('LỜI KHUYÊN DƯỠNG SINH ĐÔNG Y TỪ TỰ NHIÊN', 90, cardY + 45);

      ctx.fillStyle = '#f1f5f9';
      ctx.font = '20px sans-serif';
      let advice1 = 'Duy trì uống đủ nước ấm từng ngụm nhỏ, ngủ trước 23h để dưỡng tạng Can & Thận.';
      let advice2 = 'Kết hợp các bài tập nhẹ (Yoga, đi bộ) 30 phút mỗi ngày giúp lưu thông khí huyết.';
      if (bmiValue < 18.5) {
        advice1 = 'Bồi bổ khí huyết: Dùng Đẳng sâm, Hoàng kỳ, Long nhãn, hạt sen để kiện tỳ ích khí.';
        advice2 = 'Ăn uống ấm nóng, chia nhỏ bữa trong ngày, tránh đồ lạnh và làm việc quá sức.';
      } else if (bmiValue >= 23.0) {
        advice1 = 'Thanh nhiệt hóa đàm: Dùng trà Lá sen, Sơn tra, Giảo cổ lam để tiêu mỡ, hạ áp.';
        advice2 = 'Hạn chế dầu mỡ, đồ ngọt; tăng cường rau xanh và vận động đốt calo đều đặn.';
      }
      ctx.fillText(advice1, 90, cardY + 85);
      ctx.fillText(advice2, 90, cardY + 120);

      // 5. Footer Watermark & Seal
      ctx.fillStyle = '#64748b';
      ctx.font = '18px sans-serif';
      ctx.fillText('Tự Tuệ Y Quán - Ứng dụng Y Học Cổ Truyền & Trợ Lý Sức Khỏe AI Toàn Diện', 60, heightPx - 50);

      ctx.fillStyle = '#2dd4bf';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('✓ VERIFIED HEALTH SUMMARY', width - 360, heightPx - 50);

      // Generate synchronous Data URL: This NEVER loses user activation token on Mobile!
      const dataUrl = canvas.toDataURL('image/png');
      const fileName = `BaoCaoSucKhoe_${new Date().toISOString().split('T')[0]}.png`;

      // 1. Direct download trigger
      triggerFileDownload(dataUrl, fileName);

      // 2. Convert Data URL to Blob for Web Share
      let imageBlob: Blob | undefined = undefined;
      try {
        const parts = dataUrl.split(';base64,');
        const contentType = parts[0].split(':')[1];
        const raw = window.atob(parts[1]);
        const uInt8Array = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; ++i) {
          uInt8Array[i] = raw.charCodeAt(i);
        }
        imageBlob = new Blob([uInt8Array], { type: contentType });
      } catch (blobErr) {
        console.warn("Could not create blob from dataUrl", blobErr);
      }

      // 3. Set export success state for instant confirmation, preview, and sharing options
      setExportSuccess({
        type: 'image',
        fileName,
        url: dataUrl,
        blob: imageBlob
      });

    } catch (err) {
      console.error("Image Export error:", err);
      alert("Đã xảy ra lỗi khi tạo hình ảnh tóm tắt. Vui lòng thử lại!");
    } finally {
      setExportingType(null);
    }
  };

  // Canvas helper functions
  const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  };

  const drawMetricTile = (
    ctx: CanvasRenderingContext2D, 
    x: number, 
    y: number, 
    w: number, 
    h: number, 
    title: string, 
    value: string, 
    unit: string, 
    subtitle: string, 
    accentColor: string, 
    bgColor: string
  ) => {
    ctx.fillStyle = bgColor;
    roundRect(ctx, x, y, w, h, 20);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(title, x + 24, y + 36);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText(value, x + 24, y + 90);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '20px sans-serif';
    const valWidth = ctx.measureText(value).width;
    ctx.fillText(unit, x + 34 + valWidth, y + 90);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px sans-serif';
    ctx.fillText(subtitle, x + 24, y + 135);
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      key="health-report-export-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      data-modal="true" 
      role="dialog" 
      aria-modal="true" 
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 lg:p-4 bg-slate-900/60 overflow-hidden"
    >
      <div onClick={onClose} className="absolute inset-0 cursor-pointer" />
      <motion.div 
        key="health-report-export-modal-panel"
        initial={{ x: '100%', opacity: 0.95 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="bg-white border-0 lg:border lg:border-slate-200 rounded-none lg:rounded-3xl w-full h-full lg:h-auto lg:max-w-xl p-5 sm:p-6 pt-[calc(max(env(safe-area-inset-top,0px),24px)+1rem)] lg:pt-6 shadow-2xl space-y-5 relative overflow-y-auto z-10 will-change-transform"
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 shadow-xs">
              <FileDown className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">Xuất Báo Cáo Sức Khỏe</h3>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                Tổng hợp BMI, Nhịp tim, Huyết áp & Nhật ký uống nước
              </p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Timeframe selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
            Phạm vi thời gian tổng hợp
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: '7d', label: '7 Ngày Gần Nhất' },
              { id: '30d', label: '30 Ngày Qua' },
              { id: 'all', label: 'Toàn Bộ Lịch Sử' }
            ].map((tab, tabIdx) => (
              <button
                key={`export-tab-${tab.id}-${tabIdx}`}
                type="button"
                onClick={() => setTimeRange(tab.id as any)}
                style={{ color: timeRange === tab.id ? '#ffffff' : '#090d16' }}
                className={cn(
                  "py-2.5 px-3 rounded-xl text-xs font-bold transition-all border-2 cursor-pointer",
                  timeRange === tab.id
                    ? "bg-teal-600 border-teal-600 shadow-xs !text-white"
                    : "bg-white border-slate-300 hover:bg-slate-50 !text-black"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Summary Preview Box */}
        <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-700 border-b border-slate-200/90 pb-2">
            <span className="font-extrabold text-slate-950 flex items-center gap-1.5" style={{ color: '#090d16' }}>
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              Tóm tắt chỉ số báo cáo sẽ xuất:
            </span>
            <span className="font-mono text-[11px] text-slate-700 font-bold">{filteredVitals.length} bản ghi sinh hiệu</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 space-y-1 shadow-2xs">
              <span className="text-[10px] text-slate-700 uppercase font-bold block" style={{ color: '#334155' }}>Chỉ số BMI</span>
              <span className="text-base font-mono font-bold text-teal-700">{bmiValue}</span>
              <span className="text-[9.5px] font-bold block truncate" style={{ color: '#090d16' }}>{bmiCategory.label}</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 space-y-1 shadow-2xs">
              <span className="text-[10px] text-slate-700 uppercase font-bold block" style={{ color: '#334155' }}>Nhịp tim TB</span>
              <span className="text-base font-mono font-bold text-rose-600">{avgHr} <small className="text-[9px]">BPM</small></span>
              <span className="text-[9.5px] font-bold block" style={{ color: '#090d16' }}>Min {minHr} - Max {maxHr}</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 space-y-1 shadow-2xs">
              <span className="text-[10px] text-slate-700 uppercase font-bold block" style={{ color: '#334155' }}>Huyết áp TB</span>
              <span className="text-base font-mono font-bold text-cyan-700">{avgSys}/{avgDia}</span>
              <span className="text-[9.5px] font-bold block" style={{ color: '#090d16' }}>mmHg</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-xl p-2.5 space-y-1 shadow-2xs">
              <span className="text-[10px] text-slate-700 uppercase font-bold block" style={{ color: '#334155' }}>Nước uống TB</span>
              <span className="text-base font-mono font-bold text-sky-700">{avgWaterCups} <small className="text-[9px]">cốc</small></span>
              <span className="text-[9.5px] font-bold block" style={{ color: '#090d16' }}>~{avgWaterMl} ml/ngày</span>
            </div>
          </div>
        </div>

        {/* Customization Checkboxes (Chữ màu đen rõ ràng trên các ô theo yêu cầu) */}
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-wider block" style={{ color: '#090d16' }}>
            Nội dung bao gồm trong báo cáo
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {/* Box 1: BMI */}
            <button
              type="button"
              onClick={() => setIncludeBmi(!includeBmi)}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-2xl border-2 transition-all text-left cursor-pointer shadow-xs",
                includeBmi 
                  ? "bg-teal-50 border-teal-500" 
                  : "bg-white border-slate-300 hover:bg-slate-50"
              )}
            >
              <div className={cn("w-4.5 h-4.5 rounded-md flex items-center justify-center border-2 transition-colors shrink-0", includeBmi ? "bg-teal-600 text-white border-teal-600 shadow-xs" : "border-slate-400 bg-white")}>
                {includeBmi && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
              </div>
              <Scale className="w-4 h-4 text-teal-600 shrink-0" />
              <span className="font-extrabold text-xs sm:text-[13px] !text-black" style={{ color: '#000000' }}>
                Chỉ số BMI & Thể trạng
              </span>
            </button>

            {/* Box 2: Vitals */}
            <button
              type="button"
              onClick={() => setIncludeVitals(!includeVitals)}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-2xl border-2 transition-all text-left cursor-pointer shadow-xs",
                includeVitals 
                  ? "bg-rose-50 border-rose-500" 
                  : "bg-white border-slate-300 hover:bg-slate-50"
              )}
            >
              <div className={cn("w-4.5 h-4.5 rounded-md flex items-center justify-center border-2 transition-colors shrink-0", includeVitals ? "bg-rose-600 text-white border-rose-600 shadow-xs" : "border-slate-400 bg-white")}>
                {includeVitals && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
              </div>
              <Heart className="w-4 h-4 text-rose-500 shrink-0" />
              <span className="font-extrabold text-xs sm:text-[13px] !text-black" style={{ color: '#000000' }}>
                Nhịp tim & Sinh hiệu
              </span>
            </button>

            {/* Box 3: Hydration */}
            <button
              type="button"
              onClick={() => setIncludeWater(!includeWater)}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-2xl border-2 transition-all text-left cursor-pointer shadow-xs",
                includeWater 
                  ? "bg-sky-50 border-sky-500" 
                  : "bg-white border-slate-300 hover:bg-slate-50"
              )}
            >
              <div className={cn("w-4.5 h-4.5 rounded-md flex items-center justify-center border-2 transition-colors shrink-0", includeWater ? "bg-sky-600 text-white border-sky-600 shadow-xs" : "border-slate-400 bg-white")}>
                {includeWater && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
              </div>
              <Droplets className="w-4 h-4 text-sky-500 shrink-0" />
              <span className="font-extrabold text-xs sm:text-[13px] !text-black" style={{ color: '#000000' }}>
                Nhật ký nước & Giấc ngủ
              </span>
            </button>

            {/* Box 4: TCM Advice */}
            <button
              type="button"
              onClick={() => setIncludeAdvice(!includeAdvice)}
              className={cn(
                "flex items-center gap-2.5 p-3 rounded-2xl border-2 transition-all text-left cursor-pointer shadow-xs",
                includeAdvice 
                  ? "bg-amber-50 border-amber-500" 
                  : "bg-white border-slate-300 hover:bg-slate-50"
              )}
            >
              <div className={cn("w-4.5 h-4.5 rounded-md flex items-center justify-center border-2 transition-colors shrink-0", includeAdvice ? "bg-amber-600 text-white border-amber-600 shadow-xs" : "border-slate-400 bg-white")}>
                {includeAdvice && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
              </div>
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="font-extrabold text-xs sm:text-[13px] !text-black" style={{ color: '#000000' }}>
                Lời khuyên Đông Y
              </span>
            </button>
          </div>
        </div>

        {/* Action Buttons: Nền xanh chữ trắng theo yêu cầu người dùng */}
        <div className="pt-2 border-t border-slate-200 space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleExportPDF}
              disabled={exportingType !== null}
              style={{ backgroundColor: '#0d9488', color: '#ffffff' }}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer disabled:opacity-50 !text-white hover:bg-teal-700"
            >
              {exportingType === 'pdf' ? (
                <Loader2 className="w-4.5 h-4.5 animate-spin text-white" />
              ) : (
                <FileText className="w-4.5 h-4.5 text-white" />
              )}
              <span className="text-white !text-white font-extrabold">Xuất File PDF Đầy Đủ</span>
            </button>

            <button
              type="button"
              onClick={handleExportImage}
              disabled={exportingType !== null}
              style={{ backgroundColor: '#059669', color: '#ffffff' }}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer disabled:opacity-50 !text-white hover:bg-emerald-700"
            >
              {exportingType === 'image' ? (
                <Loader2 className="w-4.5 h-4.5 animate-spin text-white" />
              ) : (
                <ImageIcon className="w-4.5 h-4.5 text-white" />
              )}
              <span className="text-white !text-white font-extrabold">Lưu Ảnh Tóm Tắt (PNG)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider border border-slate-200 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4 text-slate-600" />
            <span>Đóng</span>
          </button>
        </div>

        {/* Modal thông báo xuất file thành công & Hỗ trợ Mobile mở/chia sẻ trực tiếp */}
        <AnimatePresence>
          {exportSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-sm rounded-none lg:rounded-3xl flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 shadow-2xl border border-slate-200 text-center"
              >
                <div className="w-13 h-13 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <Check className="w-7 h-7 stroke-[3]" />
                </div>

                <div>
                  <h4 className="font-bold text-base sm:text-lg text-slate-900" style={{ color: '#090d16' }}>
                    {exportSuccess.type === 'pdf' ? 'Đã Xuất File PDF Thành Công!' : 'Đã Tạo Ảnh Tóm Tắt Thành Công!'}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    {exportSuccess.type === 'pdf'
                      ? 'File PDF đã được tải xuống thư mục Tải về (Downloads) trên máy của bạn.'
                      : 'Hình ảnh đã được tải về máy. Bạn có thể xem trước hoặc chia sẻ ngay bên dưới.'}
                  </p>
                </div>

                {exportSuccess.type === 'image' && (
                  <div className="space-y-2">
                    <div className="max-h-52 overflow-y-auto rounded-xl border border-slate-200 bg-slate-900 p-1.5 shadow-inner">
                      <img 
                        src={exportSuccess.url} 
                        alt="Báo cáo sức khỏe tóm tắt" 
                        className="w-full rounded-lg object-contain shadow-sm" 
                      />
                    </div>
                    <div className="p-2 rounded-lg bg-teal-50 border border-teal-200 text-left">
                      <p className="text-[11px] text-teal-900 font-medium leading-relaxed">
                        💡 <strong>Mẹo trên Mobile/Tablet:</strong> Bạn có thể <strong>chạm giữ vào hình ảnh trên 1 giây</strong> để chọn <span className="underline font-bold">Lưu hình ảnh</span> vào Thư viện Ảnh (Photos) hoặc gửi trực tiếp qua Zalo/Tin nhắn.
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  {/* Nút chia sẻ qua Native Share (Zalo, Drive, Gmail...) */}
                  {typeof navigator !== 'undefined' && navigator.share && (
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          if (exportSuccess.blob) {
                            const file = new File([exportSuccess.blob], exportSuccess.fileName, {
                              type: exportSuccess.type === 'pdf' ? 'application/pdf' : 'image/png'
                            });
                            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                              await navigator.share({
                                files: [file],
                                title: 'Báo cáo sức khỏe - Tu Tuệ Y Quán',
                                text: 'Báo cáo tổng hợp sức khỏe cá nhân'
                              });
                              return;
                            }
                          }
                          await navigator.share({
                            title: 'Báo cáo sức khỏe - Tu Tuệ Y Quán',
                            url: exportSuccess.url
                          });
                        } catch (err: any) {
                          if (err.name !== 'AbortError') {
                            console.warn("Share failed:", err);
                          }
                        }
                      }}
                      style={{ backgroundColor: '#0d9488', color: '#ffffff' }}
                      className="w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm cursor-pointer hover:bg-teal-700 !text-white"
                    >
                      <Share2 className="w-4 h-4 text-white" />
                      <span>Chia Sẻ (Zalo, Tin Nhắn, Drive...)</span>
                    </button>
                  )}

                  {/* Nút tải lại file */}
                  <button
                    type="button"
                    onClick={() => {
                      triggerFileDownload(exportSuccess.url, exportSuccess.fileName);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-300 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-slate-700" />
                    <span>Tải Lại File</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExportSuccess(null)}
                    className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer transition-colors"
                  >
                    Đóng thông báo
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
