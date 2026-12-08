import React, { useState } from 'react';
import {
  X,
  Copy,
  Check,
  Link2,
  Smartphone,
  Download,
  Upload,
  CheckCircle2,
  Bookmark,
  Award,
  AlertCircle,
} from 'lucide-react';
import {
  SavedProgress,
  buildSyncUrl,
  decodeSyncCode,
  encodeSyncCode,
} from '../utils/progressStore';
import { ALL_MODULES } from '../data/curriculum';

interface SyncProgressModalProps {
  isOpen: boolean;
  progress: SavedProgress;
  pendingIncoming?: SavedProgress | null;
  onClose: () => void;
  onApplyImport: (incoming: SavedProgress, mode: 'merge' | 'replace') => void;
}

export const SyncProgressModal: React.FC<SyncProgressModalProps> = ({
  isOpen,
  progress,
  pendingIncoming,
  onClose,
  onApplyImport,
}) => {
  const [copiedType, setCopiedType] = useState<'link' | 'code' | null>(null);
  const [pasteInput, setPasteInput] = useState('');
  const [parsedPreview, setParsedPreview] = useState<SavedProgress | null>(
    pendingIncoming ?? null
  );
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (pendingIncoming) {
      setParsedPreview(pendingIncoming);
      setErrorMsg('');
    }
  }, [pendingIncoming]);

  if (!isOpen) return null;

  const syncUrl = buildSyncUrl(progress);
  const syncCode = encodeSyncCode(progress);

  const handleCopy = (type: 'link' | 'code') => {
    const val = type === 'link' ? syncUrl : syncCode;
    navigator.clipboard?.writeText(val);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleCheckCode = () => {
    const decoded = decodeSyncCode(pasteInput);
    if (!decoded) {
      setErrorMsg('รหัสหรือลิงก์ไม่ถูกต้อง กรุณาคัดลอกใหม่ให้ครบทุกตัวอักษร');
      setParsedPreview(null);
      return;
    }
    setErrorMsg('');
    setParsedPreview(decoded);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-compass-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const decoded = decodeSyncCode(text);
      if (!decoded) {
        setErrorMsg('ไฟล์สำรองไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่ส่งออกจากเว็บนี้');
        setParsedPreview(null);
      } else {
        setErrorMsg('');
        setParsedPreview(decoded);
      }
    };
    reader.readAsText(file);
  };

  const previewQuizSum = parsedPreview
    ? Object.values(parsedPreview.quizScores).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-enter"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-[var(--accent-primary)]" />
            <h2 className="font-bold text-base sm:text-lg text-[var(--text-primary)]">
              ซิงก์ / ย้ายความคืบหน้าข้ามอุปกรณ์
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Incoming Sync Confirmation Banner */}
          {parsedPreview && (
            <div className="p-4 rounded-xl border-2 border-[var(--accent-teal)] bg-[var(--accent-teal-soft)] space-y-3">
              <div className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-teal)]" />
                พบข้อมูลความคืบหน้าที่พร้อมนำเข้า!
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-lg bg-[var(--bg-surface)]">
                  <div className="text-[var(--text-muted)]">เรียนจบ</div>
                  <div className="font-mono font-bold text-[var(--accent-teal)]">
                    {parsedPreview.completedModules.length}/{ALL_MODULES.length} บท
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[var(--bg-surface)]">
                  <div className="text-[var(--text-muted)] flex items-center justify-center gap-1">
                    <Bookmark className="w-3 h-3" /> บุ๊กมาร์ก
                  </div>
                  <div className="font-mono font-bold text-[var(--text-primary)]">
                    {parsedPreview.bookmarkedModules.length} บท
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-[var(--bg-surface)]">
                  <div className="text-[var(--text-muted)] flex items-center justify-center gap-1">
                    <Award className="w-3 h-3" /> คะแนน Quiz
                  </div>
                  <div className="font-mono font-bold text-[var(--accent-primary)]">
                    {previewQuizSum} คะแนน
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onApplyImport(parsedPreview, 'merge');
                    setParsedPreview(null);
                    setPasteInput('');
                    onClose();
                  }}
                  className="flex-1 px-4 py-2 rounded-xl bg-[var(--accent-teal)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  ผสานรวมกับเครื่องนี้ (Merge — แนะนำ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onApplyImport(parsedPreview, 'replace');
                    setParsedPreview(null);
                    setPasteInput('');
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs font-semibold hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  แทนที่ทั้งหมด
                </button>
              </div>
            </div>
          )}

          {/* Export / Send to another device */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-primary)]">
              1. ส่งความคืบหน้าจากเครื่องนี้ไปเปิดบนมือถือ / เครื่องอื่น
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              คัดลอก <strong>ลิงก์ซิงก์</strong> ส่งเข้า LINE / Note ของตัวเอง แล้วกดเปิดบนมือถือหรือคอมอีกเครื่อง
              ความคืบหน้า ตำแหน่งที่อ่านค้างไว้ บุ๊กมาร์ก และคะแนน Quiz จะตามไปทันทีโดยไม่ต้องสมัครสมาชิก
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopy('link')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-xs font-semibold transition cursor-pointer"
              >
                {copiedType === 'link' ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                {copiedType === 'link' ? 'คัดลอกลิงก์ซิงก์แล้ว!' : 'คัดลอกลิงก์ซิงก์ข้ามเครื่อง'}
              </button>

              <button
                type="button"
                onClick={() => handleCopy('code')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] text-xs font-semibold transition cursor-pointer"
              >
                {copiedType === 'code' ? <Check className="w-3.5 h-3.5 text-[var(--accent-teal)]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedType === 'code' ? 'คัดลอกรหัสแล้ว' : 'คัดลอกรหัสซิงก์'}
              </button>
            </div>
          </div>

          {/* Import from another device */}
          <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-teal)]">
              2. นำเข้าความคืบหน้าจากเครื่องอื่น
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={pasteInput}
                onChange={(e) => setPasteInput(e.target.value)}
                placeholder="วางลิงก์ซิงก์ หรือ รหัสซิงก์ ที่นี่..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] text-xs text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-teal)]"
              />
              <button
                type="button"
                onClick={handleCheckCode}
                disabled={!pasteInput.trim()}
                className="px-4 py-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                ตรวจสอบ
              </button>
            </div>
            {errorMsg && (
              <div className="text-xs text-[var(--accent-primary)] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> สำรองเป็นไฟล์ .json
              </button>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> นำเข้าจากไฟล์ .json
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
