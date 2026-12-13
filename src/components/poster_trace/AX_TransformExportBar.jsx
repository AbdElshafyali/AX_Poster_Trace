import React from 'react';
import { RotateCw, RotateCcw, FlipHorizontal2, FlipVertical2, Download, FileCode2, Keyboard } from 'lucide-react';

export default function AX_TransformExportBar({
  onRotateCw,
  onRotateCcw,
  onFlipHorizontal,
  onFlipVertical,
  onExportFormat
}) {
  return (
    <div className="space-y-3">
      <div className="p-3.5 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] space-y-2.5">
        <span className="text-xs font-extrabold text-[#0a2540] block">
          تدوير وعكس الصورة (للشف والطباعة الحرارية)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRotateCcw}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-white hover:bg-[#f1f5f9] text-[#0a2540] border border-[#cbd5e1] text-xs font-bold transition-all hover:-translate-y-0.5"
          >
            <RotateCcw size={14} />
            <span>تدوير يسار 90°</span>
          </button>
          <button
            type="button"
            onClick={onRotateCw}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-white hover:bg-[#f1f5f9] text-[#0a2540] border border-[#cbd5e1] text-xs font-bold transition-all hover:-translate-y-0.5"
          >
            <RotateCw size={14} />
            <span>تدوير يمين 90°</span>
          </button>
          <button
            type="button"
            onClick={onFlipHorizontal}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-white hover:bg-[#f1f5f9] text-[#0a2540] border border-[#cbd5e1] text-xs font-bold transition-all hover:-translate-y-0.5"
          >
            <FlipHorizontal2 size={14} />
            <span>عكس أفقي (مرآة)</span>
          </button>
          <button
            type="button"
            onClick={onFlipVertical}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-white hover:bg-[#f1f5f9] text-[#0a2540] border border-[#cbd5e1] text-xs font-bold transition-all hover:-translate-y-0.5"
          >
            <FlipVertical2 size={14} />
            <span>عكس رأسي</span>
          </button>
        </div>
      </div>

      <div className="p-3.5 bg-[#f8fafc] rounded-xl border border-[#e2e8f0] space-y-2.5">
        <span className="text-xs font-extrabold text-[#0a2540] block">
          تصدير مباشر بدقة عالية (Multi-Format Export)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onExportFormat?.('png')}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-[#0a2540] hover:bg-[#123961] text-white text-xs font-extrabold transition-all hover:-translate-y-0.5"
          >
            <Download size={14} />
            <span>PNG شفاف</span>
          </button>
          <button
            type="button"
            onClick={() => onExportFormat?.('webp')}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-[#047857] hover:bg-[#065f46] text-white text-xs font-extrabold transition-all hover:-translate-y-0.5"
          >
            <Download size={14} />
            <span>WebP خفيف</span>
          </button>
          <button
            type="button"
            onClick={() => onExportFormat?.('jpeg')}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-white hover:bg-[#f1f5f9] text-[#0a2540] border border-[#cbd5e1] text-xs font-bold transition-all hover:-translate-y-0.5"
          >
            <Download size={14} />
            <span>JPG قياسي</span>
          </button>
          <button
            type="button"
            onClick={() => onExportFormat?.('svg')}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-[20px] bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-extrabold transition-all hover:-translate-y-0.5"
          >
            <FileCode2 size={14} />
            <span>SVG فيكتور</span>
          </button>
        </div>
      </div>

      <div className="p-3 bg-white rounded-xl border border-[#e2e8f0] space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0a2540]">
          <Keyboard size={14} />
          <span>اختصارات لوحة المفاتيح</span>
        </div>
        <div className="grid grid-cols-2 gap-1 text-[11px] text-[#475569] font-semibold">
          <span>Ctrl+Z: تراجع</span>
          <span>Ctrl+P: معاينة طباعة</span>
          <span>R: تدوير 90°</span>
          <span>H / V: عكس أفقي/رأسي</span>
          <span>+ / -: تكبير وتصغير</span>
          <span>0: إعادة الضبط</span>
        </div>
      </div>
    </div>
  );
}
