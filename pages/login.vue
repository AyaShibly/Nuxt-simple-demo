<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

const { login } = useAuth()
const loading = ref(false)
const error = ref('')

async function onSubmit(payload: { email: string, password: string }) {
  loading.value = true
  error.value = ''
  try {
    await login(payload)
    await navigateTo('/profile')
  }
  catch (err: any) {
    error.value = err?.data?.statusMessage || 'Login failed'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="auth-page stack">
    <AuthForm mode="login" :loading="loading" :error="error" @submit="onSubmit" />
  </section>
</template>

<style scoped>
.auth-page {
  width: min(520px, 100%);
  margin: 0 auto;
}
</style>
