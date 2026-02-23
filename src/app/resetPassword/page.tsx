"use client"
import Link from "next/link";
import React, {useEffect} from "react";
import {useRouter} from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";





export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
       
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);      
    const [loading, setLoading] = React.useState(false);
    const [token, setToken] = React.useState("");
    const [newPassword, setNewPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [passwordsMatch, setPasswordsMatch] = React.useState(true);
    const onResetPassword = async () => {
        if (newPassword !== confirmPassword) {
            setPasswordsMatch(false);
            return;
        }   
        try {
            setLoading(true);
            const response = await axios.post("/api/users/resetPassword", {
                token,
                newPassword,
            }); 
            console.log("Reset password success", response.data);
            toast.success("Reset password success");
            router.push("/login");
        } catch (error:any) {
            console.log("Reset password failed", error.message);
            toast.error(error.message);
        } finally{
        setLoading(false);
        }
    }   
    useEffect(() => {
        if(token.length > 0 && newPassword.length > 0 && confirmPassword.length > 0) {
            setButtonDisabled(false);
        } else{
            setButtonDisabled(true);
        }
    }, [token, newPassword, confirmPassword]);
    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken || "");
    }, []);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>{loading ? "Processing" : "Reset Password"}</h1>
            <hr />
            
            <label htmlFor="newPassword">New Password</label>
            <input 
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black"
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
            />

            <label htmlFor="confirmPassword">Confirm Password</label>
            <input 
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 text-black"
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPasswordsMatch(true);
                }}
                placeholder="Confirm password"
            />

            {!passwordsMatch && (
                <p className="text-red-500 mb-4">Passwords do not match</p>
            )}

            <button
                onClick={onResetPassword}
                disabled={buttonDisabled || loading}
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 disabled:opacity-50"
            >
                {loading ? "Resetting..." : "Reset Password"}
            </button>
            
            <Link href="/login">Back to Login</Link>
        </div>
    );
}
         