<template>
  <section class="home-page stack">
    <div class="card hero-card stack">
      <h1 class="hero-title">Course Manager App</h1>
      <p class="muted hero-text">
        A Nuxt 3 full-stack demo with authentication, middleware, server API routes, and SQLite CRUD.
      </p>
      <div class="row actions">
        <NuxtLink class="button" to="/courses">Browse Courses</NuxtLink>
        <NuxtLink class="button secondary" to="/register">Create Account</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-page {
  padding: 0.2rem 0;
}

.hero-card {
  padding: clamp(1.2rem, 2.2vw, 1.8rem);
  background: linear-gradient(160deg, #ffffff 0%, #f8fafc 100%);
}

.hero-title {
  font-size: clamp(1.8rem, 3vw, 2.2rem);
}

.hero-text {
  max-width: 62ch;
  color: #475569;
}

.actions {
  padding-top: 0.2rem;
}
</style>
