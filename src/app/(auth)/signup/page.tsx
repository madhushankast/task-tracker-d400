'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FormField } from '@/components/molecules/FormField';
import { Button } from '@/components/atoms/Button';
import { AuthLayout } from '@/components/templates/AuthLayout';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const form = new FormData(e.currentTarget);
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.get('email'),
        name: form.get('name'),
        password: form.get('password'),
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'Something went wrong');
      setIsLoading(false);
    } else {
      router.push('/login');
    }
  }

  return (
    <AuthLayout>
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-6">Create account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField id="name" name="name" label="Name" type="text" />
          <FormField id="email" name="email" label="Email" type="email" required />
          <FormField id="password" name="password" label="Password" type="password" required />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button type="submit" isLoading={isLoading} className="w-full">
            Create account
          </Button>
        </form>
        <p className="mt-4 text-sm text-center text-gray-600">
          Have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
