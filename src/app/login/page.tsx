import { LoginForm } from '@/components/auth/LoginForm';
import { Leaf } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
                <Leaf className="mx-auto h-8 w-8 text-primary" />
                <h1 className="text-2xl font-semibold tracking-tight">
                    Welcome to EcoAction
                </h1>
                <p className="text-sm text-muted-foreground">
                    Select a role to use a demo account.
                </p>
            </div>
            <LoginForm />
        </div>
    </div>
  );
}
