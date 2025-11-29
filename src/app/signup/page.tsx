"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';    
import toast from 'react-hot-toast';
export default function SignupPage() {
    const router=useRouter();
    const [buttonDisabled,setButtonDisabled]=React.useState(false);
    const [loading,setLoading]=React.useState(false); 
    const [user, setUser] = React.useState({
        name: '',
        email: '',
        password: ''
    });
    const onSignup=async()=>{ //signup function async because we neet to store in db
     try{
        setLoading(true);
        const response=await axios.post('/api/users/signup',{
            name:user.name,
            email:user.email,
            password:user.password
        });
        toast.success("Account created successfully");
        console.log("Signup response",response.data);
        router.push('/login');
     } catch(error){
        toast.error("Something went wrong during signup");
     }
     finally{
        setLoading(false);
     }
    }
    useEffect(()=>{
        if(user.name.length>0 && user.email.length>0 && user.password.length>0){
            setButtonDisabled(false);
        }
       else {
        setButtonDisabled(true);
       }
    },[user]);
    return (
        <>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
                    <div className="bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md p-8 border border-slate-700">
                        <h1 className="text-4xl font-bold text-white mb-2">{loading ? "Creating Account..." : "Create Account"}</h1>
                        <p className="text-slate-400 mb-8">Join us today</p>
                        
                        <div className="space-y-5">
                            <div>
                                <label className="block text-slate-300 text-sm font-semibold mb-2">Name</label>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={user.name}
                                    onChange={(e) => setUser({...user, name: e.target.value})}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-slate-300 text-sm font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={user.email}
                                    onChange={(e) => setUser({...user, email: e.target.value})}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>
                            
                            <div>
                                <label className="block text-slate-300 text-sm font-semibold mb-2">Password</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={user.password}
                                    onChange={(e) => setUser({...user, password: e.target.value})}
                                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                                />
                            </div>
                        </div>
                        
                        <button
                            onClick={onSignup}
                            disabled={buttonDisabled}
                            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-200"
                        >
                            {buttonDisabled ? "Complete form..." : "Sign Up"}
                        </button>
                        
                        <p className="text-center text-slate-400 mt-6">
                            Already have an account? <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">Login</Link>
                        </p>
                    </div>
                </div>
        <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
                <p className="text-gray-600 mb-6">Join us today</p>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Name</label>
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={user.name}
                            onChange={(e) => setUser({...user, name: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            value={user.email}
                            onChange={(e) => setUser({...user, email: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={user.password}
                            onChange={(e) => setUser({...user, password: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
                
                <button
                    onClick={onSignup}
                    className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                >
                    {buttonDisabled ? "Signing Up" : "Sign Up"}
                </button>
                
                <p className="text-center text-gray-600 mt-4">
                    Already have an account? <Link href="/login" className="text-blue-500 hover:underline font-semibold">Login</Link>
                </p>
            </div>
        </div>
        </>
    );
}