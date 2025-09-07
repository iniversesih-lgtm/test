
import { LoginForm } from '@/components/auth/LoginForm';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background bg-pattern">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px] bg-primary text-black dark:bg-card dark:text-card-foreground p-10 rounded-2xl shadow-xl">
            <div className="flex flex-col space-y-2 text-center">
                <Leaf className="mx-auto h-12 w-12 text-black dark:text-primary" />
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                    Welcome Back to EcoEd
                </h1>
                <p className="text-md text-black/80 dark:text-muted-foreground">
                    Enter your credentials to sign in.
                </p>
            </div>
            <LoginForm />
             <p className="px-8 text-center text-sm text-black/80 dark:text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link
                    href="/signup"
                    className="underline underline-offset-4 hover:text-black/60 dark:hover:text-primary font-semibold"
                >
                    Sign Up
                </Link>
            </p>
        </div>
    </div>
  );
}
