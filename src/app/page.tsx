import { redirect } from 'next/navigation';

export default function DashboardRedirectPage() {
  // Redirect to the student profile page by default.
  // In a real app, you'd have logic to determine the user's role.
  redirect('/profile');
}
