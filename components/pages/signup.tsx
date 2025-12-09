"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock, User, Building2, ArrowRight, CheckCircle } from "lucide-react"
import { getAuthClient } from "@/lib/firebase"
import { createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from "firebase/auth"

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    password: "",
    confirmPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) {
      setStep(step + 1)
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)
    try {
      const auth = getAuthClient()
      if (!auth) throw new Error("Auth not available")
      const userCred = await createUserWithEmailAndPassword(auth, formData.email, formData.password)
      if (userCred.user && formData.fullName) {
        await updateProfile(userCred.user, { displayName: formData.fullName })
      }
      router.push("/dashboard")
    } catch (err: any) {
      setError(err?.message || "Sign up failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError(null)
    setIsLoading(true)
    try {
      const auth = getAuthClient()
      if (!auth) throw new Error("Auth not available")
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err?.message || "Google sign-in failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-1 animate-fade-in">
             <img src="/1.svg" alt="Najaf Logo" className="h-32 w-auto pl-40" />
          {/* <h1 className="text-4xl font-bold text-foreground mb-2">Create Account</h1>
          <p className="text-muted-foreground">Join VNZTech and manage your assets</p> */}
        </div>

        {/* Progress Indicator */}
        {/* <div className="flex justify-center gap-2 mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className={`w-2 h-2 rounded-full transition-all ${step === 1 ? "bg-primary w-8" : "bg-border"}`}></div>
          <div className={`w-2 h-2 rounded-full transition-all ${step === 2 ? "bg-primary w-8" : "bg-border"}`}></div>
        </div> */}

        <Card className="p-8 bg-card backdrop-blur-sm border border-border/50 animate-slide-up">
          <form onSubmit={step < 2 ? handleNextStep : handleSignUp} className="space-y-6">
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <>
                {/* Full Name Field */}
                <div className="space-y-2 animate-slide-down">
                  <Label htmlFor="fullName" className="text-foreground">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="pl-10 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
                      required
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="space-y-2 animate-slide-down" style={{ animationDelay: "0.1s" }}>
                  <Label htmlFor="email" className="text-foreground">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
                      required
                    />
                  </div>
                </div>

                {/* Company Field */}
                <div className="space-y-2 animate-slide-down" style={{ animationDelay: "0.2s" }}>
                  <Label htmlFor="company" className="text-foreground">
                    Company Name
                  </Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={handleChange}
                      className="pl-10 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
                    />
                  </div>
                </div>

                {/* Next Button */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 animate-slide-down"
                  style={{ animationDelay: "0.3s" }}
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </>
            )}

            {/* Step 2: Password */}
            {step === 2 && (
              <>
                {/* Password Field */}
                <div className="space-y-2 animate-slide-down">
                  <Label htmlFor="password" className="text-foreground">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
                      required
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Must be at least 8 characters with uppercase, lowercase, and numbers
                  </p>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2 animate-slide-down" style={{ animationDelay: "0.1s" }}>
                  <Label htmlFor="confirmPassword" className="text-foreground">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 bg-input border-border/50 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
                      required
                    />
                  </div>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start gap-2 animate-slide-down" style={{ animationDelay: "0.2s" }}>
                  <input
                    type="checkbox"
                    id="terms"
                    required
                    className="mt-1 rounded border-border/50 text-primary focus:ring-primary/30 cursor-pointer"
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                    I agree to the{" "}
                    <Link href="/terms" className="text-primary hover:text-primary/80 transition-colors">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="text-primary hover:text-primary/80 transition-colors">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                {/* Button Group */}
                <div className="flex gap-3 animate-slide-down" style={{ animationDelay: "0.3s" }}>
                  <Button
                    type="button"
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="flex-1 border-border/50 text-foreground hover:bg-card/50"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                        Creating...
                      </>
                    ) : (
                      <>
                        Create Account
                        <CheckCircle className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </div>
              </>
            )}
          </form>

          {error && <p className="text-sm text-red-600 mt-3">{error}</p>}

          {/* Divider */}
          <div className="relative my-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-1 gap-4 animate-slide-down" style={{ animationDelay: "0.5s" }}>
            <Button
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              className="border-border/50 text-foreground flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12.3c0-.68-.06-1.33-.17-1.96H12v3.72h5.5c-.24 1.3-1.02 2.4-2.17 3.14v2.6h3.5c2.04-1.88 3.21-4.65 3.21-7.5z" fill="#4285F4"/>
                <path d="M12 22c2.97 0 5.47-1 7.29-2.72l-3.5-2.6c-.97.65-2.2 1.04-3.79 1.04-2.92 0-5.4-1.96-6.29-4.6H2.9v2.88C4.74 19.9 8.12 22 12 22z" fill="#34A853"/>
                <path d="M5.71 13.12A7.99 7.99 0 015.5 12c0-.4.05-.8.11-1.18V8.02H2.9A11.98 11.98 0 001 12c0 1.92.44 3.74 1.21 5.38l3.5-2.26z" fill="#FBBC05"/>
                <path d="M12 6.5c1.62 0 3.09.56 4.24 1.66l3.19-3.19C17.47 2.98 14.97 2 12 2 8.12 2 4.74 4.1 2.9 7.02l3.5 2.88C6.6 8.55 9.08 6.5 12 6.5z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </Button>
          </div>

          {/* Sign In Link */}
          <div className="mt-6 text-center text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.6s" }}>
            Already have an account?{" "}
            <Link href="/" className="text-primary hover:text-primary/80 font-medium transition-colors">
              Sign in here
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
