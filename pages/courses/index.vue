<script setup lang="ts">
const { user } = useAuth()

const { data, refresh, error } = await useAsyncData('courses-list', async () => {
  return $fetch<{ courses: Array<{ id: number, title: string, description: string, owner_name: string, user_id: number }> }>('/api/courses')
})

const courses = computed(() => data.value?.courses || [])
</script>

<template>
  <section class="courses-page stack">
    <div class="space-between heading-row">
      <h1>All Courses</h1>
      <NuxtLink v-if="user" class="button" to="/courses/create">Create Course</NuxtLink>
    </div>

    <p v-if="error" class="error">Could not load courses.</p>

    <div class="courses-grid">
      <article v-for="course in courses" :key="course.id" class="card stack">
        <div class="space-between">
          <h3>{{ course.title }}</h3>
          <NuxtLink class="button ghost" :to="`/courses/${course.id}`">View</NuxtLink>
        </div>
        <p class="muted">By {{ course.owner_name }}</p>
        <p class="muted">{{ course.description.slice(0, 140) }}{{ course.description.length > 140 ? '...' : '' }}</p>
      </article>
    </div>

    <button class="button secondary" type="button" @click="refresh">Refresh</button>
  </section>
</template>

<style scoped>
.courses-page {
  gap: 1.1rem;
}

.heading-row {
  align-items: center;
}

.courses-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}
</style>
