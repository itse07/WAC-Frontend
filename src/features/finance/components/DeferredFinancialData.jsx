import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/shared/i18n/useLocale';
import { FinancialData } from './FinancialData';

export function DeferredFinancialData({ centerId }) {
  const { t } = useLocale();
  const marker = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (visible) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) setVisible(true);
    }, { rootMargin: '100px' });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, [visible]);

  return visible ? <FinancialData centerId={centerId} /> :
    <div ref={marker} className="window panel-body deferred-report">{t('Financial breakdown', 'التفاصيل المالية')}</div>;
}
