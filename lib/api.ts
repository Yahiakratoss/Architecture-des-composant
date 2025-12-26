const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

interface AuthResponse {
  token: string
  type: string
  id: number
  username: string
  email: string
  role: string
}

interface Client {
  id: number
  nom: string
  prenom: string
  numeroIdentite: string
  email: string
  adresse: string
}

interface Compte {
  id: number
  rib: string
  solde: number
  typeCompte: string
  statut: string
  clientId: number
  clientNom: string
  clientPrenom: string
}

interface Operation {
  id: number
  typeOperation: string
  montant: number
  dateOperation: string
  description: string
  compteSourceRib: string
  compteDestinationRib?: string
}

// Storage helpers
const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token")
  }
  return null
}

const getHeaders = () => {
  const token = getToken()
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

// Auth API
export const authApi = {
  login: async (username: string, password: string): Promise<AuthResponse> => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
    if (!res.ok) {
      let errorMessage = `Erreur ${res.status}: ${res.statusText}`
      try {
        const errorData = await res.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Response doesn't have JSON body, use status text
      }
      throw new Error(errorMessage)
    }
    return res.json()
  },

  changePassword: async (oldPassword: string, newPassword: string): Promise<void> => {
    const res = await fetch(`${API_URL}/auth/change-password`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ oldPassword, newPassword }),
    })
    if (!res.ok) {
      let errorMessage = `Erreur ${res.status}: ${res.statusText}`
      try {
        const errorData = await res.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Response doesn't have JSON body
      }
      throw new Error(errorMessage)
    }
  },
}

// Agent API
export const agentApi = {
  createClient: async (client: Omit<Client, "id"> & { username?: string; password?: string }): Promise<Client> => {
    const res = await fetch(`${API_URL}/agent/clients`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(client),
    })
    if (!res.ok) {
      let errorMessage = `Erreur ${res.status}: ${res.statusText}`
      try {
        const errorData = await res.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Response doesn't have JSON body
      }
      throw new Error(errorMessage)
    }
    return res.json()
  },

  getAllClients: async (): Promise<Client[]> => {
    const res = await fetch(`${API_URL}/agent/clients`, {
      headers: getHeaders(),
    })
    if (!res.ok) {
      const errorMessage = `Erreur ${res.status}: Erreur de récupération des clients${res.status === 401 ? " (Non authentifié)" : res.status === 403 ? " (Accès refusé - Rôle insuffisant)" : ""
        }`
      console.error(errorMessage, res)
      throw new Error(errorMessage)
    }
    return res.json()
  },

  createCompte: async (compte: {
    rib: string
    clientId: number
    typeCompte?: string
    solde?: number
  }): Promise<Compte> => {
    const res = await fetch(`${API_URL}/agent/comptes`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(compte),
    })
    if (!res.ok) {
      let errorMessage = `Erreur ${res.status}: ${res.statusText}`
      try {
        const errorData = await res.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Response doesn't have JSON body
      }
      throw new Error(errorMessage)
    }
    return res.json()
  },

  getAllComptes: async (): Promise<Compte[]> => {
    const res = await fetch(`${API_URL}/agent/comptes`, {
      headers: getHeaders(),
    })
    if (!res.ok) {
      const errorMessage = `Erreur ${res.status}: Erreur de récupération des comptes${res.status === 401 ? " (Non authentifié)" : res.status === 403 ? " (Accès refusé - Rôle insuffisant)" : ""
        }`
      console.error(errorMessage, res)
      throw new Error(errorMessage)
    }
    return res.json()
  },
}

// Client API
export const clientApi = {
  getProfile: async (): Promise<Client> => {
    const res = await fetch(`${API_URL}/client/profile`, {
      headers: getHeaders(),
    })
    if (!res.ok) throw new Error("Erreur de récupération du profil")
    return res.json()
  },

  getComptes: async (): Promise<Compte[]> => {
    const res = await fetch(`${API_URL}/client/comptes`, {
      headers: getHeaders(),
    })
    if (!res.ok) throw new Error("Erreur de récupération des comptes")
    return res.json()
  },

  getOperations: async (compteId: number): Promise<Operation[]> => {
    const res = await fetch(`${API_URL}/client/comptes/${compteId}/operations`, {
      headers: getHeaders(),
    })
    if (!res.ok) throw new Error("Erreur de récupération des opérations")
    return res.json()
  },

  getOperationsPage: async (
    compteId: number,
    page: number,
    size: number,
  ): Promise<{ content: Operation[]; totalPages: number; totalElements: number }> => {
    const res = await fetch(`${API_URL}/client/comptes/${compteId}/operations/page?page=${page}&size=${size}`, {
      headers: getHeaders(),
    })
    if (!res.ok) throw new Error("Erreur de récupération des opérations")
    return res.json()
  },

  effectuerVirement: async (virement: {
    ribSource: string
    ribDestination: string
    montant: number
    description?: string
  }): Promise<Operation> => {
    const res = await fetch(`${API_URL}/client/virement`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(virement),
    })
    if (!res.ok) {
      let errorMessage = `Erreur ${res.status}: ${res.statusText}`
      try {
        const errorData = await res.json()
        errorMessage = errorData.message || errorMessage
      } catch (e) {
        // Response doesn't have JSON body
      }
      throw new Error(errorMessage)
    }
    return res.json()
  },
}

export type { AuthResponse, Client, Compte, Operation }
