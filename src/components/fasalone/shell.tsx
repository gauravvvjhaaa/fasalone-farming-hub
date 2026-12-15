import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Bell, ChevronDown, Home, MapPin, Store, Stethoscope, Landmark, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { usePreferences } from '@/features/preferences';
import { districts } from '@/features/settings';
import { fasaloneAssets } from '@/assets/fasalone';

export function AppShell({ children }: { children: ReactNode }) {
  const { t, language, setLanguage, district, setDistrict, unreadCount } = usePreferences();
  const [districtDialogOpen, setDistrictDialogOpen] = useState(false);
  const [districtSearch, setDistrictSearch] = useState('');
  const [offline, setOffline] = useState(false);
  const path = useLocation().pathname;

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  const nav = [
    { to: '/', key: 'home', icon: Home },
    { to: '/mandi', key: 'mandi', icon: Store },
    { to: '/crop-doctor', key: 'doctor', icon: Stethoscope },
    { to: '/schemes', key: 'schemes', icon: Landmark },
    { to: '/more', key: 'profile', icon: UserRound },
  ] as const;
  const selectedDistrict = districts.find(([name]) => name === district);
  const unreadLabel = unreadCount > 99 ? '99+' : String(unreadCount);

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="brand" aria-label="FasalOne — home">
          <img src={fasaloneAssets.emblem} alt="" width="48" height="48" />
          <span className="brand-copy">
            <span className="brand-name">Fasal<span>One</span></span>
            <span className="brand-tagline">{t('tagline')}</span>
          </span>
        </Link>
        <div className="header-actions">
          <Button variant="ghost" className="language-switch px-2 text-xs" onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')} aria-label={t('language')}>
            {language === 'hi' ? 'EN' : 'हिं'}
          </Button>
          <Button variant="ghost" size="icon" asChild className="header-icon" aria-label={`${t('notificationCenter')}: ${unreadCount} ${t('alertCount')}`}>
            <Link to="/notifications">
              <Bell size={21} />
              {unreadCount > 0 && <span className="notification-count" aria-hidden="true">{unreadLabel}</span>}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild aria-label={t('profile')}>
            <Link to="/more"><UserRound size={21} /></Link>
          </Button>
        </div>
      </header>

      <div className="location-bar">
        <Button variant="ghost" className="min-h-10 px-0 text-xs" onClick={() => setDistrictDialogOpen(true)} aria-label={t('district')}>
          <MapPin size={14} />
          {language === 'hi' ? selectedDistrict?.[1] ?? district : district}, {t('haryana').replace(' सरकार', '').replace(' government', '')}
          <ChevronDown size={13} />
        </Button>
        <span className="location-context">{t('today')}</span>
      </div>

      {offline && <div className="demo-strip">{t('offline')}</div>}
      <main className="page-content">{children}</main>

      <nav className="bottom-nav" aria-label={t('mainNavigation')}>
        {nav.map(({ to, key, icon: Icon }) => {
          const active = to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`);
          return (
            <Link to={to} key={to} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
              <span className="nav-icon"><Icon aria-hidden="true" /></span>
              <span>{t(key)}</span>
            </Link>
          );
        })}
      </nav>

      <Dialog open={districtDialogOpen} onOpenChange={setDistrictDialogOpen}>
        <DialogContent className="max-w-[440px] w-[calc(100%-32px)]">
          <DialogTitle>{t('district')}</DialogTitle>
          <DialogDescription>{t('permission')}</DialogDescription>
          <Input value={districtSearch} onChange={(event) => setDistrictSearch(event.target.value)} placeholder={t('searchDistrict')} aria-label={t('searchDistrict')} className="min-h-12" />
          <div className="max-h-72 overflow-auto" role="listbox" aria-label={t('district')}>
            {districts.filter(([english, hindi]) => `${english} ${hindi}`.toLowerCase().includes(districtSearch.toLowerCase())).map(([english, hindi]) => (
              <Button key={english} variant={district === english ? 'selected' : 'ghost'} className="mb-1 min-h-11 w-full justify-start" onClick={() => { setDistrict(english); setDistrictDialogOpen(false); setDistrictSearch(''); }}>
                <MapPin size={16} />{language === 'hi' ? hindi : english}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}