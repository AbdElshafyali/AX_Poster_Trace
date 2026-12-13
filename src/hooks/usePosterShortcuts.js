import { useEffect } from 'react';

export function usePosterShortcuts({
  enabled = true,
  onUndo,
  onRotateCw,
  onFlipHorizontal,
  onFlipVertical,
  onZoomIn,
  onZoomOut,
  onResetView,
  onOpenPrint
}) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || event.target?.isContentEditable) {
        return;
      }

      const key = event.key.toLowerCase();

      if ((event.ctrlKey || event.metaKey) && key === 'z') {
        event.preventDefault();
        onUndo?.();
        return;
      }

      if ((event.ctrlKey || event.metaKey) && key === 'p') {
        event.preventDefault();
        onOpenPrint?.();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (key === 'r') {
        event.preventDefault();
        onRotateCw?.();
      } else if (key === 'h') {
        event.preventDefault();
        onFlipHorizontal?.();
      } else if (key === 'v') {
        event.preventDefault();
        onFlipVertical?.();
      } else if (key === '+' || key === '=') {
        event.preventDefault();
        onZoomIn?.();
      } else if (key === '-') {
        event.preventDefault();
        onZoomOut?.();
      } else if (key === '0') {
        event.preventDefault();
        onResetView?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    enabled,
    onUndo,
    onRotateCw,
    onFlipHorizontal,
    onFlipVertical,
    onZoomIn,
    onZoomOut,
    onResetView,
    onOpenPrint
  ]);
}
