'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(isRegister ? 'Register berhasil (dummy)' : 'Login berhasil (dummy)');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          {isRegister ? 'Register SiPina' : 'Login SiPina'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Nama
              </label>
              <input
                type="text"
                required
                placeholder="Masukkan nama"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="Masukkan email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Masukkan password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {isRegister && (
            <div>
              <label className="block text-sm font-medium mb-1">
                Konfirmasi Password
              </label>
              <input
                type="password"
                required
                placeholder="Ulangi password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            className={`w-full py-2 rounded-lg text-white transition ${
              isRegister
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-600">
          {isRegister ? 'Sudah punya akun?' : 'Belum punya akun?'}{' '}
          <span
            onClick={() => setIsRegister(!isRegister)}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            {isRegister ? 'Login' : 'Daftar'}
          </span>
        </p>
      </div>
    </div>
  );
}
