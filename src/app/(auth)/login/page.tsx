'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FormField } from '@/components/molecules/FormField';
import { Button } from '@/components/atoms/Button';
import { AuthLayout } from '@/components/templates/AuthLayout';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const password = form.get('password');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError('Invalid email or password');
      setIsLoading(false);
    } else {
      router.push('/dashboard');
    }
  }

  return (
    <AuthLayout>
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-6">Sign in</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField id="email" name="email" label="Email" type="email" required />
          <FormField id="password" name="password" label="Password" type="password" required />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" isLoading={isLoading} className="w-full">
            Sign in
          </Button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-600">
          No account?{' '}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
