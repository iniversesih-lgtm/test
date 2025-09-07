import { redirect } from 'next/navigation';

export default function WelcomePage() {
  // Redirect to the signup page by default for new users.
  redirect('/signup');
}
