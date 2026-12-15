import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Bell, Database, Info, Languages, MapPin, MessageSquare, ShieldCheck, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PageTitle, DistrictSelect } from '@/components/fasalone/shared';
import { usePreferences, type NotificationCategory, type TextSize, type ThemePreference } from '@/features/preferences';
import { fasaloneAssets } from '@/assets/fasalone';

export function MoreScreen() {
  const {
    t, language, setLanguage, theme, setTheme, textSize, setTextSize, district, displayName, setDisplayName,
    preferredCrops, togglePreferredCrop, notificationPreferences, setNotificationPreference,
    notificationPermission, requestNotificationPermission,
  } = usePreferences();
  const [reportOpen, setReportOpen] = useState(false);
  const themes: ThemePreference[] = ['dark', 'light', 'system'];
  const sizes: TextSize[] = ['small', 'normal', 'large'];
  const categoryControls: { category: NotificationCategory; label: 'weatherCategory' | 'mandiCategory' | 'schemeCategory' | 'cropCategory' }[] = [
    { category: 'weather', label: 'weatherCategory' },
    { category: 'mandi', label: 'mandiCategory' },
    { category: 'schemes', label: 'schemeCategory' },
    { category: 'crops', label: 'cropCategory' },
  ];
  const permissionLabel = notificationPermission === 'granted'
    ? 'permissionGranted'
    : notificationPermission === 'denied'
      ? 'permissionDenied'
      : notificationPermission === 'default'
        ? 'permissionDefault'
        : 'permissionUnsupported';

  return (
    <>
      <PageTitle title="settings" />
      <section className="profile-card" aria-labelledby="profile-heading">
        <span className="profile-avatar"><UserRound size={32} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 id="profile-heading">{displayName.trim() || t('profileInfo')}</h2>
          <p className="muted-copy">{district}, Haryana</p>
          <p className="muted-copy">{t('localProfile')}</p>
        </div>
      </section>

      <label className="setting-row">
        <UserRound aria-hidden="true" />
        <span className="grow"><span className="form-label">{t('displayName')}</span><Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder={t('displayNameHint')} maxLength={60} /></span>
      </label>

      <section className="setting-section">
        <h2><Languages size={20} aria-hidden="true" />{t('language')}</h2>
        <div className="segmented-control" role="group" aria-label={t('language')}>
          <Button type="button" variant={language === 'hi' ? 'selected' : 'chip'} aria-pressed={language === 'hi'} onClick={() => setLanguage('hi')}>हिंदी</Button>
          <Button type="button" variant={language === 'en' ? 'selected' : 'chip'} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>English</Button>
        </div>
      </section>

      <section className="setting-section">
        <h2><Info size={20} aria-hidden="true" />{t('theme')}</h2>
        <div className="segmented-control" role="group" aria-label={t('theme')}>
          {themes.map((value) => <Button key={value} type="button" variant={theme === value ? 'selected' : 'chip'} aria-pressed={theme === value} onClick={() => setTheme(value)}>{t(value)}</Button>)}
        </div>
      </section>

      <section className="setting-section">
        <h2><Info size={20} aria-hidden="true" />{t('textSize')}</h2>
        <div className="segmented-control" role="group" aria-label={t('textSize')}>
          {sizes.map((value) => <Button key={value} type="button" variant={textSize === value ? 'selected' : 'chip'} aria-pressed={textSize === value} onClick={() => setTextSize(value)}>{t(value === 'small' ? 'smallText' : value === 'large' ? 'largeText' : 'normalText')}</Button>)}
        </div>
      </section>

      <section className="setting-section">
        <h2><MapPin size={20} aria-hidden="true" />{t('location')}</h2>
        <DistrictSelect />
        <p className="muted-copy mt-2">{t('locationManual')}</p>
      </section>

      <section className="setting-section">
        <h2>{t('preferredCrops')}</h2>
        <div className="chips" role="group" aria-label={t('preferredCrops')}>
          {(['wheat', 'paddy', 'mustard'] as const).map((crop) => <Button key={crop} type="button" variant={preferredCrops.includes(crop) ? 'selected' : 'chip'} aria-pressed={preferredCrops.includes(crop)} onClick={() => togglePreferredCrop(crop)}>{t(crop)}</Button>)}
        </div>
      </section>

      <section className="setting-section">
        <h2><Bell size={20} aria-hidden="true" />{t('notificationSettings')}</h2>
        {categoryControls.map(({ category, label }) => (
          <div className="setting-row" key={category}>
            <span className="grow">{t(label)}</span>
            <Switch checked={notificationPreferences[category]} onCheckedChange={(checked) => setNotificationPreference(category, checked)} aria-label={t(label)} />
          </div>
        ))}
        <div className="setting-row">
          <span className="grow"><strong>{t('notificationPermission')}</strong><p>{t(permissionLabel)}</p></span>
          {notificationPermission === 'default' && <Button type="button" variant="outline" onClick={() => void requestNotificationPermission()}>{t('allowNotifications')}</Button>}
        </div>
      </section>

      <section className="setting-section">
        <h2><MessageSquare size={20} aria-hidden="true" />{t('helpSupport')}</h2>
        <div className="support-card"><img src={fasaloneAssets.support} alt="" width="76" height="76" loading="lazy" /><div><p>{t('helpSupport')}</p><p className="muted-copy">{t('reportText')}</p></div></div>
        <Button variant="link" className="mt-3 px-0" onClick={() => setReportOpen(true)}><MessageSquare size={17} />{t('report')}</Button>
      </section>

      <section className="setting-section">
        <h2><ShieldCheck size={20} aria-hidden="true" />{t('about')}</h2>
        <p className="muted-copy">{t('aboutText')}</p>
        <p className="muted-copy">{t('privacyText')}</p>
        <Button variant="ghost" asChild className="mt-2 min-h-11 justify-start px-0"><Link to="/sources"><Database size={18} />{t('sources')}<ArrowRight size={16} /></Link></Button>
      </section>

      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent className="w-[calc(100%-32px)] max-w-[440px]">
          <DialogTitle>{t('report')}</DialogTitle>
          <DialogDescription>{t('reportText')}</DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}

export function SourcesScreen() {
  const { t } = usePreferences();
  const rows = [
    ['Agmarknet / data.gov.in', 'plannedSource'],
    ['CACP / PIB', 'plannedSource'],
    ['IMD', 'plannedSource'],
    ['Weather / Mandi fixtures', 'demoOnly'],
    ['Crop Doctor', 'plannedSource'],
  ] as const;
  return <><PageTitle title="sources" sub="trustDesc" /><div className="demo-strip">{t('demoNote')}</div>{rows.map(([name, status]) => <div className="setting-row" key={name}><Database aria-hidden="true" /><div><h3>{name}</h3><p>{t(status)}</p></div></div>)}<div className="setting-row"><Info aria-hidden="true" /><div><h3>{t('schemes')}</h3><p>{t('schemeIntro')} · {t('notVerified')}</p></div></div><p className="muted-copy mt-5">{t('noOfficial')}</p></>;
}