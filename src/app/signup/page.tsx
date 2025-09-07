
import { SignupForm } from '@/components/auth/SignupForm';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background bg-pattern">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[380px] bg-primary text-black dark:bg-card dark:text-card-foreground p-8 rounded-2xl shadow-xl">
            <div className="flex flex-col space-y-2 text-center">
                <Leaf className="mx-auto h-10 w-10 text-black dark:text-primary" />
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                    Create an account
                </h1>
                <p className="text-sm text-black/80 dark:text-muted-foreground">
                    Enter your details below to create your account
                </p>
            </div>
            <SignupForm />
             <p className="px-8 text-center text-sm text-black/80 dark:text-muted-foreground">
                Already have an account?{' '}
                <Link
                    href="/login"
                    className="underline underline-offset-4 hover:text-black/60 dark:hover:text-primary font-semibold"
                >
                    Sign In
                </Link>
            </p>
        </div>
    </div>
  );
}
