<script setup lang="ts">
const { user, fetchMe } = useAuth()

await useAsyncData('auth-initial-default', async () => {
  if (!user.value) {
    await fetchMe()
  }
  return true
})
</script>

<template>
  <div class="layout-shell">
    <AppNav />
    <main class="container main-wrap">
      <section class="main-surface">
        <slot />
      </section>
    </main>
  </div>
</template>

<style scoped>
.layout-shell {
  min-height: 100dvh;
  background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
}

.main-wrap {
  display: grid;
  place-items: center;
  padding: 1.5rem 0 2.25rem;
}

.main-surface {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  padding: clamp(1rem, 2.4vw, 1.6rem);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.main-surface:hover {
  transform: translateY(-2px);
  border-color: #93c5fd;
  box-shadow: 0 14px 34px rgba(37, 99, 235, 0.12);
}

@media (max-width: 768px) {
  .main-wrap {
    padding: 1rem 0 1.5rem;
  }

  .main-surface {
    border-radius: 12px;
  }
}
</style>
