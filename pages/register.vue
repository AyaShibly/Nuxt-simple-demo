<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const { register } = useAuth()
const loading = ref(false)
const error = ref('')

async function onSubmit(payload: { name?: string, email: string, password: string }) {
  loading.value = true
  error.value = ''
  try {
    await register({
      name: payload.name || '',
      email: payload.email,
      password: payload.password
    })
    await navigateTo('/profile')
  }
  catch (err: any) {
    error.value = err?.data?.statusMessage || 'Registration failed'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-page stack">
    <AuthForm mode="register" :loading="loading" :error="error" @submit="onSubmit" />
  </section>
</template>

<style scoped>
.auth-page {
  width: min(520px, 100%);
  margin: 0 auto;
}
</style>
