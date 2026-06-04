# JMN Real Estate - Install UI Screens Script
# Run this inside your project: C:\Users\musta\jmn-app
# PowerShell: .\install-jmn-ui.ps1

Write-Host "🏠 Installing JMN Real Estate UI..." -ForegroundColor Cyan

# ─── 1. Install packages ───────────────────────────────────────────────────
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install tailwindcss@3 postcss autoprefixer @tailwindcss/forms lucide-react clsx tailwind-merge
npm install --save-dev @types/jest

# ─── 2. Create directories ─────────────────────────────────────────────────
$dirs = @(
  "src/app/(auth)/login",
  "src/app/(auth)/register",
  "src/app/(auth)/forgot-password",
  "src/app/(auth)/verify-otp",
  "src/app/(client)",
  "src/app/(client)/home",
  "src/app/(client)/properties/search",
  "src/app/(client)/properties/[id]",
  "src/app/(client)/bookings",
  "src/app/(client)/wallet",
  "src/app/(client)/notifications",
  "src/app/(client)/profile",
  "src/app/(broker)",
  "src/app/(broker)/dashboard",
  "src/app/(broker)/properties/add",
  "src/app/(admin)",
  "src/app/(admin)/dashboard",
  "src/app/(owner)",
  "src/app/(owner)/dashboard",
  "src/components/ui",
  "src/components/layout",
  "src/components/property",
  "src/components/shared",
  "src/lib"
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path $d | Out-Null }
Write-Host "✅ Directories created" -ForegroundColor Green

# ─── 3. tailwind.config.js ─────────────────────────────────────────────────
@'
/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        jmn: {
          surface: "#f7f9fb",
          "surface-dim": "#d8dadc",
          "surface-lowest": "#ffffff",
          "surface-low": "#f2f4f6",
          "surface-container": "#eceef0",
          "surface-high": "#e6e8ea",
          "on-surface": "#191c1e",
          "on-surface-variant": "#45464d",
          "inverse-surface": "#2d3133",
          outline: "#76777d",
          "outline-variant": "#c6c6cd",
          primary: "#000000",
          "on-primary": "#ffffff",
          "primary-container": "#131b2e",
          "on-primary-container": "#7c839b",
          "inverse-primary": "#bec6e0",
          secondary: "#795916",
          "on-secondary": "#ffffff",
          "secondary-container": "#fdd183",
          "on-secondary-container": "#785815",
          tertiary: "#0b1c30",
          error: "#ba1a1a",
          "error-container": "#ffdad6",
          background: "#f7f9fb",
          "on-background": "#191c1e",
          broker: "#2d6a4f",
          investor: "#6b1a1a",
        },
      },
      fontFamily: {
        serif: ['"IBM Plex Serif"', "Georgia", "serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 12px rgba(19, 27, 46, 0.06)",
        "card-hover": "0 8px 24px rgba(19, 27, 46, 0.1)",
        luxury: "0 0 0 2px rgba(121, 89, 22, 0.4)",
        modal: "0 20px 60px rgba(0, 0, 0, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { transform: "translateY(16px)", opacity: "0" }, "100%": { transform: "translateY(0)", opacity: "1" } },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
}
'@ | Set-Content "tailwind.config.js" -Encoding UTF8

# ─── 4. postcss.config.js ──────────────────────────────────────────────────
@'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
'@ | Set-Content "postcss.config.js" -Encoding UTF8

# ─── 5. globals.css ────────────────────────────────────────────────────────
@'
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Serif:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap");

@layer base {
  html[dir="rtl"] body { font-family: "IBM Plex Sans Arabic", "IBM Plex Sans", system-ui, sans-serif; }
  body { @apply bg-jmn-background text-jmn-on-surface; -webkit-font-smoothing: antialiased; }
  h1, h2, h3 { font-family: "IBM Plex Serif", Georgia, serif; }
}

@layer components {
  .btn-primary { @apply bg-jmn-primary text-white px-6 py-3 rounded font-semibold text-sm hover:bg-jmn-primary-container transition-colors active:scale-95 disabled:opacity-50; }
  .input-field { @apply w-full border border-jmn-outline-variant rounded bg-jmn-surface-lowest px-4 py-3 text-jmn-on-surface text-base placeholder:text-jmn-outline focus:outline-none focus:border-jmn-secondary focus:ring-1 focus:ring-jmn-secondary transition-colors; }
  .input-label { @apply block text-xs font-semibold uppercase tracking-widest text-jmn-on-surface-variant mb-1.5; }
  .card { @apply bg-jmn-surface-lowest rounded-lg shadow-card; }
}

@layer utilities {
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
}
'@ | Set-Content "src/app/globals.css" -Encoding UTF8

# ─── 6. layout.tsx ─────────────────────────────────────────────────────────
@'
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "جمن العقارية | منصة العقارات الشاملة",
  description: "منصة جمن العقارية الشاملة",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen bg-jmn-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
'@ | Set-Content "src/app/layout.tsx" -Encoding UTF8

# ─── 7. lib/utils.ts ───────────────────────────────────────────────────────
@'
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

export function formatPrice(price: number, currency = "SAR") {
  return new Intl.NumberFormat("ar-SA", { style: "currency", currency, maximumFractionDigits: 0 }).format(price)
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("ar-SA", { year: "numeric", month: "long", day: "numeric" }).format(new Date(date))
}
'@ | Set-Content "src/lib/utils.ts" -Encoding UTF8

# ─── 8. lib/types.ts ───────────────────────────────────────────────────────
@'
export type UserRole = "client" | "broker" | "owner" | "investor" | "admin" | "employee"

export interface Property {
  id: string; title: string; titleAr: string; price: number
  priceUnit: "monthly" | "yearly" | "total"; type: string; purpose: "sale" | "rent"
  area: number; bedrooms?: number; bathrooms?: number
  location: { city: string; district: string }
  images: string[]; isExclusive?: boolean; isFeatured?: boolean
  status: "available" | "rented" | "sold" | "pending"; createdAt: string
}
'@ | Set-Content "src/lib/types.ts" -Encoding UTF8

Write-Host "✅ Config files created" -ForegroundColor Green

# ─── 9. Components ─────────────────────────────────────────────────────────

# Logo
@'
"use client"
import { cn } from "@/lib/utils"

interface LogoProps { variant?: string; size?: "sm"|"md"|"lg"; inverted?: boolean; className?: string }

export default function Logo({ variant = "full", size = "md", inverted = false, className }: LogoProps) {
  const px = { sm: 28, md: 40, lg: 56 }[size]
  const gold = "#795916"; const navy = inverted ? "#ffffff" : "#000000"
  const Icon = () => (
    <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
      <ellipse cx="24" cy="13" rx="7" ry="12" fill={navy}/>
      <ellipse cx="24" cy="35" rx="7" ry="12" fill={navy}/>
      <ellipse cx="13" cy="24" rx="12" ry="7" fill={gold}/>
      <ellipse cx="35" cy="24" rx="12" ry="7" fill={gold}/>
      <circle cx="24" cy="24" r="5" fill={inverted ? "#191c1e" : "#f7f9fb"}/>
    </svg>
  )
  if (variant === "icon") return (<Icon />)
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Icon />
      <div className="flex flex-col leading-none">
        <span className={cn("font-serif font-semibold", inverted ? "text-white" : "text-jmn-primary", size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-lg")}>جمن</span>
        <span className={cn("font-sans font-medium tracking-widest uppercase", inverted ? "text-white/70" : "text-jmn-outline", size === "lg" ? "text-sm" : "text-[10px]")}>JMN Real Estate</span>
      </div>
    </div>
  )
}
'@ | Set-Content "src/components/shared/Logo.tsx" -Encoding UTF8

# Button
@'
"use client"
import { cn } from "@/lib/utils"
import { Loader2 } from "lucide-react"
import { ButtonHTMLAttributes, forwardRef } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary"|"secondary"|"ghost"|"danger"; size?: "sm"|"md"|"lg"|"icon"
  loading?: boolean; fullWidth?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant="primary", size="md", loading, fullWidth, children, disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-jmn-primary text-white hover:bg-jmn-primary-container",
      secondary: "bg-transparent text-jmn-secondary border border-jmn-secondary hover:bg-jmn-secondary-container",
      ghost: "bg-transparent text-jmn-on-surface hover:bg-jmn-surface-container",
      danger: "bg-jmn-error text-white",
    }
    const sizes = { sm:"px-4 py-2 text-sm", md:"px-6 py-3 text-sm", lg:"px-8 py-4 text-base", icon:"p-2.5" }
    return (
      <button ref={ref} disabled={disabled||loading}
        className={cn("inline-flex items-center justify-center gap-2 font-semibold rounded transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed", variants[variant], sizes[size], fullWidth&&"w-full", className)}
        {...props}>
        {loading && <Loader2 className="w-4 h-4 animate-spin"/>}
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"
export default Button
'@ | Set-Content "src/components/ui/Button.tsx" -Encoding UTF8

# Input
@'
"use client"
import { cn } from "@/lib/utils"
import { InputHTMLAttributes, forwardRef } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; icon?: React.ReactNode }

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, label, error, icon, ...props }, ref) => (
  <div className="w-full">
    {label && <label className="block text-xs font-semibold uppercase tracking-widest text-jmn-on-surface-variant mb-1.5">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute inset-y-0 start-3 flex items-center text-jmn-outline pointer-events-none">{icon}</span>}
      <input ref={ref} className={cn("w-full border rounded bg-jmn-surface-lowest px-4 py-3 text-jmn-on-surface text-base placeholder:text-jmn-outline focus:outline-none transition-colors", error?"border-jmn-error focus:ring-1 focus:ring-jmn-error":"border-jmn-outline-variant focus:border-jmn-secondary focus:ring-1 focus:ring-jmn-secondary", icon&&"ps-10", className)} {...props}/>
    </div>
    {error && <p className="mt-1 text-xs text-jmn-error">{error}</p>}
  </div>
))
Input.displayName = "Input"
export default Input
'@ | Set-Content "src/components/ui/Input.tsx" -Encoding UTF8

# BottomNav
@'
"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Heart, MessageCircle, User } from "lucide-react"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/home", icon: Home, label: "الرئيسية" },
  { href: "/properties/search", icon: Search, label: "بحث" },
  { href: "/favorites", icon: Heart, label: "المفضلة" },
  { href: "/messages", icon: MessageCircle, label: "رسائل" },
  { href: "/profile", icon: User, label: "حسابي" },
]

export default function BottomNav() {
  const p = usePathname()
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 bg-jmn-surface-lowest border-t border-jmn-outline-variant">
      <div className="flex items-center justify-around px-2 py-1">
        {nav.map(({ href, icon: Icon, label }) => {
          const active = p === href || p.startsWith(href + "/")
          return (
            <Link key={href} href={href} className={cn("flex flex-col items-center gap-0.5 py-2 px-3 rounded-lg transition-colors", active?"text-jmn-primary":"text-jmn-outline hover:text-jmn-on-surface-variant")}>
              <Icon className={cn("w-5 h-5", active&&"stroke-[2.5]")}/>
              <span className="text-[10px] font-semibold">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
'@ | Set-Content "src/components/layout/BottomNav.tsx" -Encoding UTF8

# AppShell
@'
import BottomNav from "./BottomNav"
export default function AppShell({ children, hideNav = false }: { children: React.ReactNode; hideNav?: boolean }) {
  return (
    <div className="min-h-screen bg-jmn-background flex flex-col">
      <main className={`flex-1 ${!hideNav ? "pb-20" : ""}`}>{children}</main>
      {!hideNav && <BottomNav />}
    </div>
  )
}
'@ | Set-Content "src/components/layout/AppShell.tsx" -Encoding UTF8

Write-Host "✅ Components created" -ForegroundColor Green

# ─── 10. Pages ─────────────────────────────────────────────────────────────

# Splash page
@'
"use client"
import Link from "next/link"
import Logo from "@/components/shared/Logo"

export default function SplashPage() {
  return (
    <div className="min-h-screen bg-jmn-primary-container flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-jmn-primary-container via-jmn-primary-container/95 to-jmn-primary"/>
      <div className="absolute top-1/4 -end-16 w-64 h-64 rounded-full bg-jmn-secondary/10 blur-3xl"/>
      <div className="relative flex-1 flex flex-col items-center justify-between px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center gap-6 text-center">
          <Logo size="lg" inverted/>
          <div className="mt-4">
            <h1 className="font-serif text-3xl font-bold text-white">منصة جمن العقارية</h1>
            <p className="mt-2 text-white/70 text-base max-w-xs mx-auto">ابحث، استثمر، وأدر عقاراتك بكل سهولة</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {["بيع وإيجار","وسطاء معتمدون","استثمار عقاري","جولة افتراضية"].map(f=>(
              <span key={f} className="bg-white/10 text-white/80 text-xs px-3 py-1 rounded-full">{f}</span>
            ))}
          </div>
        </div>
        <div className="w-full max-w-sm space-y-3">
          <Link href="/login" className="block">
            <button className="w-full bg-jmn-secondary text-white py-4 rounded-xl font-semibold text-base">تسجيل الدخول</button>
          </Link>
          <Link href="/register" className="block">
            <button className="w-full border border-white/30 text-white py-4 rounded-xl font-semibold text-base hover:bg-white/10 transition-colors">إنشاء حساب جديد</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/page.tsx" -Encoding UTF8

# Auth layout (no nav)
@'
export default function AuthLayout({ children }: { children: React.ReactNode }) { return <>{children}</> }
'@ | Set-Content "src/app/(auth)/layout.tsx" -Encoding UTF8

# Login
@'
"use client"
import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, Lock, Phone } from "lucide-react"
import Logo from "@/components/shared/Logo"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"

export default function LoginPage() {
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    await new Promise(r=>setTimeout(r,1500)); setLoading(false)
    window.location.href = "/home"
  }
  return (
    <div className="min-h-screen bg-jmn-background flex flex-col">
      <div className="h-1.5 bg-gradient-to-l from-jmn-secondary via-jmn-primary-container to-jmn-primary"/>
      <div className="flex-1 flex flex-col px-6 py-10">
        <div className="flex justify-center mb-10"><Logo size="lg"/></div>
        <div className="mb-8">
          <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">مرحباً بعودتك</h1>
          <p className="mt-1 text-jmn-outline text-sm">سجّل دخولك للمتابعة</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="رقم الجوال" type="tel" placeholder="05xxxxxxxx" icon={<Phone className="w-4 h-4"/>} required/>
          <div className="relative">
            <Input label="كلمة المرور" type={show?"text":"password"} placeholder="••••••••" icon={<Lock className="w-4 h-4"/>} required/>
            <button type="button" onClick={()=>setShow(!show)} className="absolute end-3 bottom-3 text-jmn-outline">
              {show?<EyeOff className="w-4 h-4"/>:<Eye className="w-4 h-4"/>}
            </button>
          </div>
          <div className="flex justify-end">
            <Link href="/forgot-password" className="text-jmn-secondary text-sm font-medium">نسيت كلمة المرور؟</Link>
          </div>
          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="rounded-xl mt-2">تسجيل الدخول</Button>
        </form>
        <p className="text-center text-sm text-jmn-outline mt-6">
          ليس لديك حساب؟ <Link href="/register" className="text-jmn-secondary font-semibold">إنشاء حساب</Link>
        </p>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(auth)/login/page.tsx" -Encoding UTF8

# Register
@'
"use client"
import { useState } from "react"
import Link from "next/link"
import { User, Phone, Lock } from "lucide-react"
import Logo from "@/components/shared/Logo"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"

const roles = [
  { value:"client", label:"عميل", desc:"أبحث عن عقار للسكن أو الاستئجار" },
  { value:"broker", label:"وسيط عقاري", desc:"أعمل في مجال الوساطة العقارية" },
  { value:"owner", label:"مالك / مطور", desc:"أمتلك عقارات أو مشاريع للبيع" },
  { value:"investor", label:"مستثمر", desc:"أبحث عن فرص استثمارية عقارية" },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    await new Promise(r=>setTimeout(r,1500)); setLoading(false)
    window.location.href = "/verify-otp"
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col">
      <div className="h-1.5 bg-gradient-to-l from-jmn-secondary via-jmn-primary-container to-jmn-primary"/>
      <div className="flex-1 flex flex-col px-6 py-8">
        <div className="flex justify-center mb-8"><Logo size="md"/></div>
        <div className="flex justify-center gap-2 mb-6">
          {[1,2].map(s=><div key={s} className={`h-1.5 rounded-full transition-all ${s===step?"w-8 bg-jmn-secondary":"w-4 bg-jmn-outline-variant"}`}/>)}
        </div>
        {step===1 ? (
          <>
            <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface mb-6">من أنت؟</h1>
            <div className="space-y-3">
              {roles.map(r=>(
                <button key={r.value} onClick={()=>{setRole(r.value);setStep(2)}}
                  className={`w-full text-start border-2 rounded-xl p-4 transition-all ${role===r.value?"border-jmn-secondary bg-jmn-surface-low":"border-jmn-outline-variant bg-jmn-surface-lowest hover:shadow-card"}`}>
                  <p className="font-semibold text-jmn-on-surface text-sm">{r.label}</p>
                  <p className="text-xs text-jmn-outline mt-0.5">{r.desc}</p>
                </button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface mb-2">أنشئ حسابك</h1>
            <Input label="الاسم الكامل" placeholder="محمد أحمد" icon={<User className="w-4 h-4"/>} required/>
            <Input label="رقم الجوال" type="tel" placeholder="05xxxxxxxx" icon={<Phone className="w-4 h-4"/>} required/>
            <Input label="كلمة المرور" type="password" placeholder="8 أحرف على الأقل" icon={<Lock className="w-4 h-4"/>} required/>
            <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="rounded-xl mt-2">إنشاء الحساب</Button>
          </form>
        )}
        <p className="text-center text-sm text-jmn-outline mt-6">
          لديك حساب؟ <Link href="/login" className="text-jmn-secondary font-semibold">تسجيل الدخول</Link>
        </p>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(auth)/register/page.tsx" -Encoding UTF8

# OTP
@'
"use client"
import { useState, useRef } from "react"
import Logo from "@/components/shared/Logo"
import Button from "@/components/ui/Button"
import { ShieldCheck } from "lucide-react"

export default function OTPPage() {
  const [otp, setOtp] = useState(["","","","","",""])
  const [loading, setLoading] = useState(false)
  const refs = useRef<(HTMLInputElement|null)[]>([])

  const handleChange = (i: number, v: string) => {
    if(!/^\d*$/.test(v)) return
    const n=[...otp]; n[i]=v.slice(-1); setOtp(n)
    if(v&&i<5) refs.current[i+1]?.focus()
  }
  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if(e.key==="Backspace"&&!otp[i]&&i>0) refs.current[i-1]?.focus()
  }
  const verify = async () => {
    setLoading(true); await new Promise(r=>setTimeout(r,1500)); setLoading(false)
    window.location.href = "/home"
  }

  return (
    <div className="min-h-screen bg-jmn-background flex flex-col px-6 py-10">
      <div className="flex justify-center mb-10"><Logo size="md"/></div>
      <div className="flex flex-col items-center text-center flex-1">
        <div className="w-16 h-16 rounded-full bg-jmn-secondary-container flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-jmn-secondary"/>
        </div>
        <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">التحقق من الهوية</h1>
        <p className="mt-2 text-jmn-outline text-sm max-w-xs">أدخل الرمز المكون من 6 أرقام المرسل لجوالك</p>
        <div className="flex gap-3 mt-8" dir="ltr">
          {otp.map((d,i)=>(
            <input key={i} ref={el=>{refs.current[i]=el}} type="text" inputMode="numeric" maxLength={1} value={d}
              onChange={e=>handleChange(i,e.target.value)} onKeyDown={e=>handleKeyDown(i,e)}
              className={`w-11 h-14 text-center text-xl font-bold border-2 rounded-lg focus:outline-none transition-all ${d?"border-jmn-secondary bg-jmn-secondary-container text-jmn-secondary":"border-jmn-outline-variant bg-white"}`}/>
          ))}
        </div>
        <Button onClick={verify} variant="primary" fullWidth size="lg" loading={loading} disabled={otp.some(d=>!d)} className="mt-8 rounded-xl max-w-sm">
          تحقق وتابع
        </Button>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(auth)/verify-otp/page.tsx" -Encoding UTF8

# Forgot password
@'
"use client"
import { useState } from "react"
import Link from "next/link"
import { Phone } from "lucide-react"
import Logo from "@/components/shared/Logo"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const handle = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true)
    await new Promise(r=>setTimeout(r,1500)); setLoading(false); setSent(true)
  }
  return (
    <div className="min-h-screen bg-jmn-background flex flex-col px-6 py-10">
      <div className="flex justify-center mb-10"><Logo size="md"/></div>
      {!sent ? (
        <form onSubmit={handle} className="space-y-6">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-jmn-on-surface">نسيت كلمة المرور؟</h1>
            <p className="mt-2 text-jmn-outline text-sm">سنرسل لك رمز التحقق على جوالك</p>
          </div>
          <Input label="رقم الجوال" type="tel" placeholder="05xxxxxxxx" icon={<Phone className="w-4 h-4"/>} required/>
          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="rounded-xl">إرسال رمز التحقق</Button>
        </form>
      ) : (
        <div className="text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <h2 className="font-serif text-xl font-semibold text-jmn-on-surface">تم الإرسال!</h2>
          <Link href="/verify-otp"><Button variant="primary" fullWidth size="lg" className="rounded-xl">أدخل الرمز</Button></Link>
        </div>
      )}
    </div>
  )
}
'@ | Set-Content "src/app/(auth)/forgot-password/page.tsx" -Encoding UTF8

# Client layout
@'
import AppShell from "@/components/layout/AppShell"
export default function ClientLayout({ children }: { children: React.ReactNode }) { return <AppShell>{children}</AppShell> }
'@ | Set-Content "src/app/(client)/layout.tsx" -Encoding UTF8

# Home page
@'
"use client"
import Link from "next/link"
import { Bell, Search, MapPin, TrendingUp, Home, Building2, Warehouse, Leaf, ArrowLeft } from "lucide-react"
import Logo from "@/components/shared/Logo"

const categories = [
  { icon: Home, label:"شقق", href:"/properties/search?type=apartment", color:"bg-blue-50 text-blue-700" },
  { icon: Building2, label:"فلل", href:"/properties/search?type=villa", color:"bg-purple-50 text-purple-700" },
  { icon: Warehouse, label:"مكاتب", href:"/properties/search?type=office", color:"bg-amber-50 text-amber-700" },
  { icon: Leaf, label:"أراضي", href:"/properties/search?type=land", color:"bg-green-50 text-green-700" },
]

const featured = [
  { id:"1", titleAr:"فيلا فاخرة - حي النرجس", price:"2,800,000 ريال", type:"للبيع", img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80", exclusive:true },
  { id:"2", titleAr:"شقة عصرية - العليا", price:"8,500 ريال/شهر", type:"للإيجار", img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80", exclusive:false },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      <header className="bg-jmn-primary px-4 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" inverted/>
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="relative">
              <Bell className="w-5 h-5 text-white/80"/>
              <span className="absolute -top-1 -end-1 w-3.5 h-3.5 bg-jmn-secondary rounded-full text-[8px] text-white flex items-center justify-center font-bold">3</span>
            </Link>
            <Link href="/profile">
              <div className="w-8 h-8 rounded-full bg-jmn-secondary flex items-center justify-center">
                <span className="text-white text-xs font-bold">م</span>
              </div>
            </Link>
          </div>
        </div>
        <p className="text-white/60 text-sm">مرحباً،</p>
        <h2 className="font-serif text-xl font-semibold text-white">محمد أحمد 👋</h2>
        <Link href="/properties/search" className="block mt-4">
          <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 shadow-md">
            <Search className="w-4 h-4 text-jmn-outline"/>
            <span className="text-jmn-outline text-sm">ابحث عن عقارك المثالي...</span>
          </div>
        </Link>
      </header>
      <div className="px-4 py-5 space-y-6">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {["الرياض","جدة","الدمام","مكة","المدينة"].map((city,i)=>(
            <button key={city} className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${i===0?"bg-jmn-primary text-white":"bg-jmn-surface-lowest border border-jmn-outline-variant text-jmn-on-surface-variant"}`}>
              <MapPin className="w-3 h-3"/>{city}
            </button>
          ))}
        </div>
        <div>
          <h3 className="font-serif font-semibold text-jmn-on-surface mb-3">تصفح حسب النوع</h3>
          <div className="grid grid-cols-4 gap-2">
            {categories.map(({icon:Icon,label,href,color})=>(
              <Link key={label} href={href} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-jmn-surface-lowest shadow-card">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}><Icon className="w-5 h-5"/></div>
                <span className="text-xs font-medium text-jmn-on-surface">{label}</span>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">عقارات مميزة</h3>
            <Link href="/properties/search" className="flex items-center gap-1 text-jmn-secondary text-sm font-medium">عرض الكل <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180"/></Link>
          </div>
          <div className="space-y-3">
            {featured.map(p=>(
              <Link key={p.id} href={`/properties/${p.id}`}>
                <div className="bg-jmn-surface-lowest rounded-xl shadow-card overflow-hidden">
                  <div className="relative aspect-video">
                    <img src={p.img} alt={p.titleAr} className="w-full h-full object-cover"/>
                    {p.exclusive&&<span className="absolute top-2 start-2 bg-jmn-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">حصري</span>}
                    <span className={`absolute top-2 end-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${p.type==="للبيع"?"bg-blue-600 text-white":"bg-green-600 text-white"}`}>{p.type}</span>
                  </div>
                  <div className="p-3">
                    <p className="font-serif font-bold text-jmn-primary">{p.price}</p>
                    <p className="text-sm text-jmn-on-surface mt-0.5">{p.titleAr}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="bg-jmn-primary-container rounded-xl p-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp className="w-4 h-4 text-jmn-secondary"/>
              <span className="text-jmn-secondary text-xs font-bold uppercase">استثمار عقاري</span>
            </div>
            <p className="font-serif text-white font-semibold">ابدأ رحلتك الاستثمارية</p>
            <p className="text-white/60 text-xs">عوائد سنوية تصل إلى 12%</p>
          </div>
          <Link href="/owner/dashboard" className="bg-jmn-secondary text-white text-xs font-bold px-4 py-2 rounded-lg">اكتشف الآن</Link>
        </div>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(client)/home/page.tsx" -Encoding UTF8

Write-Host "✅ Auth + Client home pages created" -ForegroundColor Green

# Profile page
@'
"use client"
import Link from "next/link"
import { ChevronLeft, User, Shield, Bell, Wallet, FileText, HelpCircle, LogOut, Star, Settings } from "lucide-react"

const menu = [
  { icon:User, label:"بيانات الحساب", href:"/profile/edit", desc:"الاسم، الجوال، البريد" },
  { icon:Shield, label:"الأمان والخصوصية", href:"/profile/security", desc:"كلمة المرور، التحقق بخطوتين" },
  { icon:Bell, label:"إعدادات التنبيهات", href:"/profile/notifications", desc:"تخصيص الإشعارات" },
  { icon:Wallet, label:"المحفظة الرقمية", href:"/wallet", desc:"الرصيد والمعاملات" },
  { icon:FileText, label:"وثائقي القانونية", href:"/documents", desc:"العقود والمستندات" },
  { icon:Star, label:"باقة الاشتراك", href:"/subscriptions", desc:"الباقة الحالية: مجاني" },
  { icon:Settings, label:"إعدادات التطبيق", href:"/settings", desc:"اللغة، المظهر" },
  { icon:HelpCircle, label:"الدعم والمساعدة", href:"/support", desc:"تواصل معنا" },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-jmn-background">
      <div className="bg-gradient-to-b from-jmn-primary-container to-jmn-primary px-4 pt-12 pb-10">
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-jmn-secondary-container flex items-center justify-center border-4 border-white/20">
              <span className="font-serif text-3xl font-bold text-jmn-secondary">م</span>
            </div>
            <span className="absolute bottom-0 end-0 w-6 h-6 bg-green-500 rounded-full border-2 border-white"/>
          </div>
          <h2 className="font-serif text-xl font-semibold text-white mt-3">محمد أحمد السلمي</h2>
          <p className="text-white/60 text-sm">+966 50 123 4567</p>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-6">
          {[{label:"عقارات محفوظة",value:"12"},{label:"معاينات محجوزة",value:"3"},{label:"طلبات نشطة",value:"2"}].map(s=>(
            <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="font-serif text-2xl font-bold text-white">{s.value}</p>
              <p className="text-white/60 text-[10px] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 py-4 space-y-2">
        {menu.map(({icon:Icon,label,href,desc})=>(
          <Link key={href} href={href} className="flex items-center gap-3 bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
            <div className="w-10 h-10 rounded-lg bg-jmn-surface-container flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-jmn-primary-container"/>
            </div>
            <div className="flex-1">
              <p className="font-medium text-jmn-on-surface text-sm">{label}</p>
              <p className="text-xs text-jmn-outline mt-0.5">{desc}</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-jmn-outline rtl:rotate-180"/>
          </Link>
        ))}
        <button className="w-full flex items-center gap-3 bg-red-50 rounded-xl p-4 mt-4">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <LogOut className="w-5 h-5 text-red-600"/>
          </div>
          <span className="text-red-600 font-medium text-sm">تسجيل الخروج</span>
        </button>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(client)/profile/page.tsx" -Encoding UTF8

# Broker layout
@'
import AppShell from "@/components/layout/AppShell"
export default function BrokerLayout({ children }: { children: React.ReactNode }) { return <AppShell>{children}</AppShell> }
'@ | Set-Content "src/app/(broker)/layout.tsx" -Encoding UTF8

# Broker Dashboard
@'
"use client"
import Link from "next/link"
import { TrendingUp, Building2, Eye, Users, Plus, Bell, ArrowUpRight } from "lucide-react"
import Logo from "@/components/shared/Logo"

const stats = [
  { label:"إجمالي المبيعات", value:"1,850,000 ر", icon:TrendingUp, color:"bg-blue-50 text-blue-700" },
  { label:"العقارات النشطة", value:"24", icon:Building2, color:"bg-purple-50 text-purple-700" },
  { label:"المشاهدات", value:"1,240", icon:Eye, color:"bg-amber-50 text-amber-700" },
  { label:"العملاء", value:"38", icon:Users, color:"bg-green-50 text-green-700" },
]

const listings = [
  { id:"1", title:"فيلا حي النرجس", price:"2,800,000 ر", status:"available", views:142 },
  { id:"2", title:"شقة العليا 3 غرف", price:"8,500 ر/شهر", status:"rented", views:89 },
  { id:"3", title:"مكتب تجاري جدة", price:"45,000 ر/سنة", status:"pending", views:67 },
]

export default function BrokerDashboard() {
  return (
    <div className="min-h-screen bg-jmn-background">
      <header className="bg-jmn-primary px-4 pt-12 pb-5">
        <div className="flex items-center justify-between mb-4">
          <Logo size="sm" inverted/>
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-white/80"/>
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">و</span>
            </div>
          </div>
        </div>
        <h2 className="font-serif text-lg font-semibold text-white">أحمد الزهراني</h2>
        <span className="bg-green-500/20 text-green-300 text-xs font-semibold px-2 py-1 rounded-full border border-green-500/30">وسيط معتمد ✓</span>
      </header>
      <div className="px-4 py-5 space-y-6">
        <div className="grid grid-cols-2 gap-3">
          {stats.map(({label,value,icon:Icon,color})=>(
            <div key={label} className="bg-jmn-surface-lowest rounded-xl p-4 shadow-card">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}><Icon className="w-4 h-4"/></div>
              <p className="font-serif font-bold text-lg text-jmn-on-surface">{value}</p>
              <p className="text-xs text-jmn-outline">{label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Link href="/broker/properties/add" className="flex flex-col items-center gap-2 p-3 bg-jmn-primary rounded-xl">
            <Plus className="w-6 h-6 text-white"/><span className="text-xs font-medium text-white">إضافة عقار</span>
          </Link>
          <Link href="/broker/clients" className="flex flex-col items-center gap-2 p-3 bg-jmn-surface-lowest rounded-xl shadow-card">
            <Users className="w-6 h-6 text-jmn-primary-container"/><span className="text-xs font-medium text-jmn-on-surface">العملاء</span>
          </Link>
          <Link href="/broker/analytics" className="flex flex-col items-center gap-2 p-3 bg-jmn-surface-lowest rounded-xl shadow-card">
            <TrendingUp className="w-6 h-6 text-jmn-secondary"/><span className="text-xs font-medium text-jmn-on-surface">الإحصائيات</span>
          </Link>
        </div>
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-semibold text-jmn-on-surface">آخر العقارات</h3>
            <Link href="/broker/properties" className="text-jmn-secondary text-xs font-medium">عرض الكل</Link>
          </div>
          <div className="space-y-2">
            {listings.map(l=>(
              <div key={l.id} className="bg-jmn-surface-lowest rounded-xl p-3 shadow-card flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-jmn-surface-container flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-5 h-5 text-jmn-primary-container"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-jmn-on-surface truncate">{l.title}</p>
                  <p className="text-xs text-jmn-outline">{l.price} • {l.views} مشاهدة</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${l.status==="available"?"bg-green-100 text-green-700":l.status==="rented"?"bg-blue-100 text-blue-700":"bg-amber-100 text-amber-700"}`}>
                  {l.status==="available"?"متاح":l.status==="rented"?"مؤجر":"قيد المراجعة"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
'@ | Set-Content "src/app/(broker)/dashboard/page.tsx" -Encoding UTF8

# Admin layout
@'
import AppShell from "@/components/layout/AppShell"
export default function AdminLayout({ children }: { children: React.ReactNode }) { return <AppShell hideNav>{children}</AppShell> }
'@ | Set-Content "src/app/(admin)/layout.tsx" -Encoding UTF8

# Owner layout
@'
import AppShell from "@/components/layout/AppShell"
export default function OwnerLayout({ children }: { children: React.ReactNode }) { return <AppShell>{children}</AppShell> }
'@ | Set-Content "src/app/(owner)/layout.tsx" -Encoding UTF8

Write-Host "✅ All pages created!" -ForegroundColor Green
Write-Host ""
Write-Host "─────────────────────────────────────" -ForegroundColor Cyan
Write-Host "🚀 Now run:  npm run dev" -ForegroundColor Yellow
Write-Host "🌐 Open:     http://localhost:3000" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────" -ForegroundColor Cyan
Write-Host ""
Write-Host "Available pages:" -ForegroundColor White
Write-Host "  /            → Splash Screen" -ForegroundColor Gray
Write-Host "  /login       → تسجيل الدخول" -ForegroundColor Gray
Write-Host "  /register    → إنشاء حساب" -ForegroundColor Gray
Write-Host "  /home        → الرئيسية" -ForegroundColor Gray
Write-Host "  /profile     → الملف الشخصي" -ForegroundColor Gray
Write-Host "  /broker/dashboard → لوحة الوسيط" -ForegroundColor Gray
