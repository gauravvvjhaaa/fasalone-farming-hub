import { createFileRoute } from '@tanstack/react-router';
import { NotificationsScreen } from '@/screens/notifications';
import { pageHead } from '@/features/head';

export const Route = createFileRoute('/notifications')({
  head: () => pageHead('Notification centre', 'Review local crop reminders and manage notification preferences.'),
  component: NotificationsScreen,
});