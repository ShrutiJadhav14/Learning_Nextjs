"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [buttonDisabled, setButtonDisabled] = useState(true);

  useEffect(() => {
    if (user.email && user.password) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/users/login", user);

      toast.success("Login successful");
      router.push("/profile");
    } catch (error) {
      toast.error("Login failed. Check credentials.");
      console.log("Login error =>", error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col items-center">
      <header className="w-full flex items-center justify-between px-6 py-4 bg-black"></header>

      <div className="w-full max-w-md mx-auto text-center mt-8">
        <h1 className="text-2xl font-extrabold">Welcome back</h1>
        <p className="mt-2 text-sm text-gray-400">
          Sign in to continue to your account.
        </p>
      </div>

      <div className="flex flex-1 items-center justify-center w-full">
        <div className="max-w-md w-full space-y-8">
          <form
            className="space-y-6 bg-black border border-gray-700 p-8 rounded"
            onSubmit={handleSubmit}
          >
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                value={user.email}
                onChange={(e) =>
                  setUser({ ...user, email: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-600 bg-black text-white rounded"
              />

              <input
                type="password"
                placeholder="Password"
                value={user.password}
                onChange={(e) =>
                  setUser({ ...user, password: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-600 bg-black text-white rounded"
              />
            </div>

            <div className="text-right">
              <Link href="/forgot" className="text-indigo-400">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={buttonDisabled}
              className="w-full py-2 px-4 rounded bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
            >
              Sign in
            </button>

            <div className="text-center text-sm">
              <Link href="/signin" className="text-indigo-400">
                Create an account
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
