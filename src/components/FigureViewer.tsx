import React, { useEffect, useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { FIGURES } from '../data';

interface FigureViewerProps {
  figureId: string;
  compact?: boolean;
  className?: string;
}

export const FigureViewer: React.FC<FigureViewerProps> = ({
  figureId,
  compact = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const fig = FIGURES?.[figureId];

  useEffect(() => {
    setImgError(false);
  }, [figureId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!fig) {
    return null;
  }

  const baseUrl = import.meta.env.BASE_URL || './';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const src = `${normalizedBase}exam-figs/${fig.filename}`;

  return (
    <>
      <figure
        className={`rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs ${className}`}
      >
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                fig.chapter === 'DC-DC'
                  ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200'
                  : 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200'
              }`}
            >
              {fig.chapter}
            </span>
            <span className="text-xs font-semibold text-stone-800 dark:text-stone-100 truncate">
              {fig.title}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900/70 border border-teal-200 dark:border-teal-800 transition-colors cursor-pointer"
            title="Phóng to hình"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Phóng to</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full block bg-white p-2 sm:p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 cursor-zoom-in group"
          title="Nhấn để phóng to sơ đồ / đồ thị"
        >
          {imgError ? (
            <div className="flex flex-col items-center justify-center py-8 text-stone-500 bg-slate-50 rounded-lg border border-dashed border-slate-300">
              <ImageIcon className="w-8 h-8 mb-2 opacity-60" />
              <span className="text-xs">Không tải được hình: {fig.filename}</span>
            </div>
          ) : (
            <img
              src={src}
              alt={fig.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className={`mx-auto object-contain transition-transform duration-200 group-hover:scale-[1.01] ${
                compact ? 'max-h-48' : 'max-h-72 sm:max-h-80'
              } w-auto`}
            />
          )}
        </button>

        <figcaption className="px-3 py-2 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs">
          <span className="text-stone-700 dark:text-stone-300">{fig.caption}</span>
          <span className="text-[11px] text-stone-500 dark:text-stone-400 shrink-0">
            Nguồn: {fig.source}
          </span>
        </figcaption>
      </figure>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={fig.title}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 truncate">
                  {fig.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 truncate">
                  {fig.source}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 text-stone-700 dark:text-stone-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-white p-4 flex items-center justify-center">
              <img
                src={src}
                alt={fig.title}
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>

            <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {fig.caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FigureViewer;
