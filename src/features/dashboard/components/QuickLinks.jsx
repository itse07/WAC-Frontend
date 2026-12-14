import { Link } from 'react-router-dom';
import { useLocale } from '@/shared/i18n/useLocale';
import { recordTitle } from '@/shared/records/recordTitle';
import { recordIcons } from '@/shared/records/recordIcons';
import { useAccount } from '@/shared/session/accountContext';
import { Icon } from '@/shared/ui/Icon';
import { Window } from '@/shared/ui/Window';

export function QuickLinks({ keys }) {
  const { t, language } = useLocale();
  const account = useAccount();
  return <Window title={t('Quick access', 'وصول سريع')} icon="folder">
    <div className="shortcuts">{keys.map(key => <Link key={key} to={'/' + key} className="shortcut">
      <span className="tile-icon"><Icon name={recordIcons[key]} /></span>{recordTitle(key, language, account.role)}
      <Icon name="next" className="directional" />
    </Link>)}</div>
  </Window>;
}
