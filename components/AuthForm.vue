<script setup lang="ts">
const props = defineProps<{
  mode: 'login' | 'register'
  loading?: boolean
  error?: string
}>()

const emit = defineEmits<{
  submit: [payload: { name?: string, email: string, password: string }]
}>()

const name = ref('')
const email = ref('')
const password = ref('')

function onSubmit() {
  emit('submit', {
    name: props.mode === 'register' ? name.value : undefined,
    email: email.value,
    password: password.value
  })
}
</script>

<template>
  <form class="card stack" @submit.prevent="onSubmit">
    <h2>{{ mode === 'register' ? 'Create an Account' : 'Welcome Back' }}</h2>

    <div v-if="mode === 'register'" class="stack">
      <label for="name">Name</label>
      <input id="name" v-model="name" class="input" type="text" required minlength="2" maxlength="120" />
    </div>

    <div class="stack">
      <label for="email">Email</label>
      <input id="email" v-model="email" class="input" type="email" required />
    </div>

    <div class="stack">
      <label for="password">Password</label>
      <input id="password" v-model="password" class="input" type="password" required minlength="6" maxlength="120" />
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <button class="button submit-btn" type="submit" :disabled="loading">
      {{ loading ? 'Please wait...' : mode === 'register' ? 'Register' : 'Login' }}
    </button>
  </form>
</template>

<style scoped>
form {
  padding: 1.25rem;
}

h2 {
  font-size: 1.4rem;
  color: #0f172a;
}

label {
  font-size: 0.92rem;
  font-weight: 600;
  color: #475569;
}

.submit-btn {
  width: 100%;
  margin-top: 0.35rem;
}
</style>
