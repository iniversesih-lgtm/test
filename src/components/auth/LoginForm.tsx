'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Leaf } from 'lucide-react';

interface LoginFormProps extends React.HTMLAttributes<HTMLDivElement> {}

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
  role: z.enum(['student', 'teacher'], { required_error: 'Please select a role.' }),
});

type FormData = z.infer<typeof loginSchema>;

export function LoginForm({ className, ...props }: LoginFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      role: 'student',
    },
  });
  const router = useRouter();
  const { toast } = useToast();
  const role = watch('role');

  async function onSubmit(data: FormData) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo error handling
    if (data.email === 'fail@example.com') {
        toast({
            title: "Login Failed",
            description: "Incorrect email or password. Please try again.",
            variant: "destructive",
        });
        return;
    }
    if (data.email === 'no-user@example.com') {
        toast({
            title: "Login Failed",
            description: "No account found with that email address.",
            variant: "destructive",
        });
        return;
    }
    
    toast({
        title: "Login Successful",
        description: "Welcome back!",
    });

    if (data.role === 'teacher') {
      router.push('/teacher/dashboard');
    } else {
      router.push('/profile');
    }
  }

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="name@example.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isSubmitting}
              {...register('email')}
            />
            {errors?.email && (
              <p className="px-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              placeholder="••••••••"
              type="password"
              disabled={isSubmitting}
              {...register('password')}
            />
            {errors?.password && (
              <p className="px-1 text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <Label>Role</Label>
            <RadioGroup
              defaultValue="student"
              className="flex gap-4"
              onValueChange={(value: 'student' | 'teacher') => setValue('role', value)}
              disabled={isSubmitting}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="student" id="student" />
                <Label htmlFor="student">Student</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="teacher" id="teacher" />
                <Label htmlFor="teacher">Teacher</Label>
              </div>
            </RadioGroup>
             {errors?.role && (
              <p className="px-1 text-xs text-destructive">
                {errors.role.message}
              </p>
            )}
          </div>
          <button className={cn(buttonVariants())} disabled={isSubmitting}>
            {isSubmitting && (
              <Leaf className="mr-2 h-4 w-4 animate-spin" />
            )}
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
}
