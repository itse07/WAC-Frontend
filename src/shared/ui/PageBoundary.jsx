import { Component } from 'react';
import { ErrorMessage } from '@/shared/ui/ErrorMessage';
import { useLocale } from '@/shared/i18n/useLocale';

class LoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function PageBoundary({ children }) {
  const { t } = useLocale();
  return <LoadBoundary fallback={<ErrorMessage
    error={{ message: t('This page could not load. Refresh and try again.', 'تعذر تحميل الصفحة. أعيدي تحميلها وحاولي مجددًا.') }}
    retry={() => window.location.reload()} />}>{children}</LoadBoundary>;
}
