'use client';

import { useState } from 'react';
import { supabase } from '../lib/SupabaseClient';

export default function AuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert('Cuenta creada, revisa tu email');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-10 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-zinc-900">
        {mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
      </h2>
      <form onSubmit={handleAuth} className="space-y-3">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded text-zinc-900"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full rounded text-zinc-900"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {mode === 'login' ? 'Entrar' : 'Registrarse'}
        </button>
      </form>
      <p className="text-center mt-4 text-sm">
        {mode === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
        <button
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="text-blue-600 underline"
        >
          {mode === 'login' ? 'Registrate' : 'Inicia sesión'}
        </button>
      </p>
    </div>
  );
}
