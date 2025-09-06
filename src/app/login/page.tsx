import { LoginForm } from '@/components/auth/LoginForm';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background bg-pattern">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[380px] bg-card p-8 rounded-2xl shadow-xl">
            <div className="flex flex-col space-y-2 text-center">
                <Leaf className="mx-auto h-10 w-10 text-primary" />
                <h1 className="text-3xl font-bold tracking-tight font-headline">
                    Welcome to EcoEd
                </h1>
                <p className="text-sm text-muted-foreground">
                    Select a role to sign in to your demo account.
                </p>
            </div>
            <LoginForm />
             <p className="px-8 text-center text-sm text-muted-foreground">
                Don&apos;t have an account?{' '}
                <Link
                    href="/signup"
                    className="underline underline-offset-4 hover:text-primary font-semibold"
                >
                    Sign Up
                </Link>
            </p>
        </div>
    </div>
  );
}
