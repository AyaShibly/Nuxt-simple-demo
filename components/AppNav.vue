<script setup lang="ts">
const { user, logout } = useAuth()
const route = useRoute()

const isAuthed = computed(() => Boolean(user.value))

async function onLogout() {
  await logout()
  await navigateTo('/login')
}
</script>

<template>
  <header class="nav-wrap">
    <nav class="container nav space-between">
      <NuxtLink class="brand" to="/">Course Manager</NuxtLink>

      <div class="row nav-links">
        <NuxtLink to="/courses" :class="{ active: route.path.startsWith('/courses') }">Courses</NuxtLink>
        <NuxtLink v-if="isAuthed" to="/profile" :class="{ active: route.path === '/profile' }">Profile</NuxtLink>
        <NuxtLink v-if="!isAuthed" to="/login">Login</NuxtLink>
        <NuxtLink v-if="!isAuthed" to="/register">Register</NuxtLink>
        <button v-if="isAuthed" class="button logout-btn" type="button" @click="onLogout">Logout</button>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.nav-wrap {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(10px);
  background: rgba(248, 250, 252, 0.82);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04);
}

.nav {
  min-height: 66px;
}

.brand {
  font-weight: 700;
  color: #0f172a;
}

.nav-links a {
  color: #475569;
  padding: 0.36rem 0.6rem;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.nav-links a:hover {
  color: #0f172a;
  background: #f8fafc;
  border-color: #e2e8f0;
}

.nav-links a.active {
  color: #1d4ed8;
  background: #eff6ff;
  border-color: #93c5fd;
}

.logout-btn {
  width: auto;
  padding: 0.5rem 0.82rem;
}
</style>
