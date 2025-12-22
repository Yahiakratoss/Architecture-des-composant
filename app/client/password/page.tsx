import { ChangePasswordForm } from "@/components/change-password-form"

export default function ClientPasswordPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Sécurité</h1>
        <p className="text-muted-foreground">Gérez vos paramètres de sécurité</p>
      </div>
      <div className="max-w-md">
        <ChangePasswordForm />
      </div>
    </div>
  )
}
