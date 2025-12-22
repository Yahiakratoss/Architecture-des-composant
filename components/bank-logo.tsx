import { Building2 } from "lucide-react"

export function BankLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
        <Building2 className="h-6 w-6 text-primary-foreground" />
      </div>
      <div className="flex flex-col">
        <span className="text-lg font-bold leading-tight text-foreground">EY & HY Bank</span>
        <span className="text-xs text-muted-foreground">Elasri_Yahia & Hilmi_Yousra</span>
      </div>
    </div>
  )
}
