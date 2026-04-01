<script setup lang="ts">
const { user, fetchMe } = useAuth()

await useAsyncData('auth-initial-dashboard', async () => {
  if (!user.value) {
    await fetchMe()
  }
  return true
})
</script>

<template>
  <div class="layout-shell">
    <AppNav />
    <main class="container dashboard-wrap">
      <section class="dashboard-surface">
        <slot />
      </section>
    </main>
  </div>
</template>

<style scoped>
.layout-shell {
  min-height: 100dvh;
  background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);
}

.dashboard-wrap {
  display: grid;
  place-items: center;
  padding: 1.5rem 0 2.25rem;
}

.dashboard-surface {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  padding: clamp(1rem, 2.4vw, 1.6rem);
}

@media (max-width: 768px) {
  .dashboard-wrap {
    padding: 1rem 0 1.5rem;
  }

  .dashboard-surface {
    border-radius: 12px;
  }
}
</style>
