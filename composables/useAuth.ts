type AuthUser = {
  id: number
  name: string
  email: string
}

type AuthResponse = {
  user: AuthUser | null
}

export function useAuth() {
  const user = useState<AuthUser | null>('auth-user', () => null)
  const loading = useState<boolean>('auth-loading', () => false)

  async function fetchMe() {
    loading.value = true
    try {
      const response = await $fetch<AuthResponse>('/api/auth/me')
      user.value = response.user
      return response.user
    }
    finally {
      loading.value = false
    }
  }

  async function login(payload: { email: string, password: string }) {
    const response = await $fetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: payload
    })
    user.value = response.user
    return response.user
  }

  async function register(payload: { name: string, email: string, password: string }) {
    const response = await $fetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: payload
    })
    user.value = response.user
    return response.user
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    user.value = null
  }

  return {
    user,
    loading,
    fetchMe,
    login,
    register,
    logout
  }
}
