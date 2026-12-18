import { useMemo, useState, type FormEvent } from 'react';
import { Bell, CloudSun, Landmark, Leaf, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageTitle } from '@/components/fasalone/shared';
import { usePreferences, type NotificationCategory, type NotificationRecord } from '@/features/preferences';
import { fasaloneAssets } from '@/assets/fasalone';

type NotificationFilter = 'all' | NotificationCategory;

function categoryText(category: NotificationCategory) {
  if (category === 'weather') return 'weatherCategory';
  if (category === 'mandi') return 'mandiCategory';
  if (category === 'schemes') return 'schemeCategory';
  return 'cropCategory';
}

function CategoryIcon({ category }: { category: NotificationCategory }) {
  if (category === 'weather') return <CloudSun size={20} aria-hidden="true" />;
  if (category === 'mandi') return <Store size={20} aria-hidden="true" />;
  if (category === 'schemes') return <Landmark size={20} aria-hidden="true" />;
  return <Leaf size={20} aria-hidden="true" />;
}

function NotificationCard({ item, onMarkRead }: { item: NotificationRecord; onMarkRead: (id: string) => void }) {
  const { t, language } = usePreferences();
  const created = new Date(item.createdAt);
  const due = new Date(item.dueAt);
  const formatter = new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <article className={`notification-item ${item.read ? '' : 'unread-item'}`}>
      <span className="notification-category-icon"><CategoryIcon category={item.category} /></span>
      <div className="notification-item-main">
        <strong>{item.title}</strong>
        <p>{t('cropReminderCategory')} · {t('createdLocally')}</p>
        <time dateTime={item.createdAt}>{formatter.format(created)}</time>
        <p>{t('dueDate')}: {new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium' }).format(due)}</p>
      </div>
      <div className="notification-item-actions">
        {item.read ? <span className="muted-copy">{t('read')}</span> : <span className="notification-dot" aria-label={t('unread')} />}
        {!item.read && <Button type="button" variant="ghost" size="sm" onClick={() => onMarkRead(item.id)} aria-label={`${t('markRead')}: ${item.title}`}>{t('markRead')}</Button>}
      </div>
    </article>
  );
}

export function NotificationsScreen() {
  const { t, notifications, unreadCount, markNotificationRead, markAllNotificationsRead, clearNotifications, addLocalReminder } = usePreferences();
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saved, setSaved] = useState(false);
  const filters: { key: NotificationFilter; label: 'allNotifications' | 'weatherCategory' | 'mandiCategory' | 'schemeCategory' | 'cropCategory' }[] = [
    { key: 'all', label: 'allNotifications' },
    { key: 'weather', label: 'weatherCategory' },
    { key: 'mandi', label: 'mandiCategory' },
    { key: 'schemes', label: 'schemeCategory' },
    { key: 'crops', label: 'cropCategory' },
  ];
  const visibleNotifications = useMemo(() => filter === 'all' ? notifications : notifications.filter((item) => item.category === filter), [filter, notifications]);

  const submitReminder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !dueDate) return;
    addLocalReminder(title, new Date(`${dueDate}T12:00:00`).toISOString());
    setTitle('');
    setDueDate('');
    setSaved(true);
  };

  const filteredEmpty = notifications.length > 0 && visibleNotifications.length === 0;

  return (
    <>
      <PageTitle title="notificationCenter" sub="noLiveNotifications" />
      <div className="notification-toolbar">
        <span className="muted-copy">{unreadCount} {t('alertCount')}</span>
        <div className="flex flex-wrap gap-2">
          {unreadCount > 0 && <Button type="button" variant="outline" onClick={markAllNotificationsRead}>{t('markAllRead')}</Button>}
          {notifications.length > 0 && <Button type="button" variant="ghost" onClick={clearNotifications}>{t('clearNotifications')}</Button>}
        </div>
      </div>

      <div className="notification-filter" role="group" aria-label={t('notificationCenter')}>
        {filters.map(({ key, label }) => <Button key={key} type="button" variant={filter === key ? 'selected' : 'chip'} aria-pressed={filter === key} onClick={() => setFilter(key)}>{t(label)}</Button>)}
      </div>

      {visibleNotifications.length > 0 ? visibleNotifications.map((item) => <NotificationCard key={item.id} item={item} onMarkRead={markNotificationRead} />) : (
        <div className="empty-state">
          {filteredEmpty
            ? <><Bell size={34} aria-hidden="true" /><h2>{t('noFilteredNotifications')}</h2></>
            : <><img className="notification-empty-art" src={fasaloneAssets.notificationBell} alt="" width="150" height="145" loading="lazy" /><h2>{t('noNotifications')}</h2><p>{t('noLiveNotifications')}</p></>}
        </div>
      )}

      <form className="notification-form" onSubmit={submitReminder}>
        <h2>{t('createReminder')}</h2>
        <p className="muted-copy">{t('localOnlyNotice')}</p>
        <label><span className="form-label">{t('reminderTitle')}</span><Input value={title} onChange={(event) => { setTitle(event.target.value); setSaved(false); }} placeholder={t('reminderTitleHint')} maxLength={120} required /></label>
        <label><span className="form-label">{t('reminderDate')}</span><Input type="date" value={dueDate} onChange={(event) => { setDueDate(event.target.value); setSaved(false); }} required /></label>
        <Button type="submit" className="min-h-11">{t('addReminder')}</Button>
        {saved && <p className="muted-copy" role="status">{t('reminderCreated')}</p>}
      </form>
    </>
  );
}