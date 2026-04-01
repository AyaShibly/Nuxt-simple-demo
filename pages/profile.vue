<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'dashboard'
})

const { user } = useAuth()

const { data, refresh, error } = await useAsyncData('my-courses', async () => {
  const response = await $fetch<{ courses: Array<{ id: number, title: string, description: string, user_id: number }> }>('/api/courses')

  return {
    courses: response.courses.filter((course) => course.user_id === user.value?.id)
  }
})
</script>

<template>
  <section class="profile-page stack">
    <div class="card intro-card stack">
      <h1>Dashboard</h1>
      <p v-if="user" class="muted">Signed in as {{ user.name }} ({{ user.email }})</p>
      <NuxtLink class="button" to="/courses/create">Create New Course</NuxtLink>
    </div>

    <h2>My Courses</h2>
    <p v-if="error" class="error">Could not load your courses.</p>

    <div class="courses-grid">
      <article v-for="course in data?.courses || []" :key="course.id" class="card stack">
        <div class="space-between">
          <h3>{{ course.title }}</h3>
          <div class="row action-links">
            <NuxtLink class="button ghost" :to="`/courses/${course.id}`">Open</NuxtLink>
            <NuxtLink class="button ghost" :to="`/courses/edit/${course.id}`">Edit</NuxtLink>
          </div>
        </div>
        <p class="muted">{{ course.description.slice(0, 140) }}{{ course.description.length > 140 ? '...' : '' }}</p>
      </article>
    </div>

    <button class="button secondary" type="button" @click="refresh">Refresh</button>
  </section>
</template>

<style scoped>
.profile-page {
  gap: 1.1rem;
}

.intro-card {
  background: linear-gradient(165deg, #ffffff 0%, #f8fafc 100%);
}

.courses-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.action-links {
  flex-wrap: wrap;
}

.action-links :deep(a) {
  font-size: 0.92rem;
}
</style>
