"use client"

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Signup() {

    
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [result,setResult] = useState(null);

    const signInWithGoogle = async () => {
        const {data,error} = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: "http://localhost:3000/dashboard"
            }
        })
        if(error){
            console.log(error)
        }else{
            console.log("Sign in with google successful")
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault();
    
        const {data,error} = await supabase.auth.signUp({
            email,
            password
        },{ redirectTo: "/dashboard" })

        if(error){
            setResult({success:false,message:error.message})
        }else{
            setResult({success:true,message:"Signup successful"})
        }
    }

    return (
    <div className="h-screen flex items-center justify-center">
      <form
        onSubmit={handleSignup}
        className="w-[350px] p-8 border rounded-xl space-y-4"
      >
        <h1 className="text-2xl font-semibold">Create Account</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black text-white p-2 rounded">
          Sign Up
        </button>
        
        <button className="w-full bg-black text-white p-2 rounded" onClick={signInWithGoogle}>
          Sign In with Google
        </button>
        
        {result && (
          <div className={`p-2 rounded ${result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {result.message}
          </div>
        )}
      </form>
    </div>
    )
}