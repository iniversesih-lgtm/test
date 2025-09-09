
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

interface SignupFormProps extends React.HTMLAttributes<HTMLDivElement> {}

const signupSchema = z.object({
  name: z.string().min(1, { message: 'Name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  role: z.enum(['student', 'teacher'], { required_error: 'Please select a role.' }),
  teacherId: z.string().optional(),
}).refine(data => data.role !== 'student' || !!data.teacherId, {
    message: "Teacher ID is required for students.",
    path: ["teacherId"],
});


type FormData = z.infer<typeof signupSchema>;

export function SignupForm({ className, ...props }: SignupFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      role: 'student',
    },
  });
  const router = useRouter();
  const { toast } = useToast();
  const role = watch('role');

  async function onSubmit(data: FormData) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Demo error handling
    if (data.email === 'taken@example.com') {
        toast({
            title: "Account Creation Failed",
            description: "An account with this email already exists.",
            variant: "destructive",
        });
        return;
    }
    
    toast({
        title: "Account Created!",
        description: "Your account has been successfully created. Please log in.",
        variant: "success",
    });

    router.push('/login');
  }

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              type="text"
              autoCapitalize="words"
              autoCorrect="off"
              disabled={isSubmitting}
              {...register('name')}
            />
            {errors?.name && (
              <p className="px-1 text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>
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

          {role === 'student' && (
             <div className="grid gap-2">
                <Label htmlFor="teacherId">Teacher ID</Label>
                <Input
                  id="teacherId"
                  placeholder="TCH-..."
                  type="text"
                  disabled={isSubmitting}
                  {...register('teacherId')}
                />
                {errors?.teacherId && (
                  <p className="px-1 text-xs text-destructive">
                    {errors.teacherId.message}
                  </p>
                )}
             </div>
          )}

          <button className={cn(buttonVariants())} disabled={isSubmitting}>
            {isSubmitting && (
              <Leaf className="mr-2 h-4 w-4 animate-spin" />
            )}
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
