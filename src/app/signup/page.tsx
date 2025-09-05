import { SignupForm } from '@/components/auth/SignupForm';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
                <Leaf className="mx-auto h-8 w-8 text-primary" />
                <h1 className="text-2xl font-semibold tracking-tight">
                    Create an account
                </h1>
                <p className="text-sm text-muted-foreground">
                    Enter your details below to create your account
                </p>
            </div>
            <SignupForm />
             <p className="px-8 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link
                    href="/login"
                    className="underline underline-offset-4 hover:text-primary"
                >
                    Sign In
                </Link>
            </p>
        </div>
    </div>
  );
}
