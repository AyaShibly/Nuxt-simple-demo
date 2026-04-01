<script setup lang="ts">
const route = useRoute()
const { user } = useAuth()

const { data, error, refresh } = await useAsyncData(`course-${route.params.id}`, async () => {
  return $fetch<{ course: { id: number, title: string, description: string, user_id: number, owner_name: string, created_at: string } }>(
    `/api/courses/${route.params.id}`
  )
})

const course = computed(() => data.value?.course)
const isOwner = computed(() => course.value && user.value && course.value.user_id === user.value.id)
const deleting = ref(false)
const deleteError = ref('')

async function onDelete() {
  if (!course.value) {
    return
  }

  deleting.value = true
  deleteError.value = ''

  try {
    await $fetch(`/api/courses/${course.value.id}`, { method: 'DELETE' })
    await navigateTo('/courses')
  }
  catch (err: any) {
    deleteError.value = err?.data?.statusMessage || 'Delete failed'
  }
  finally {
    deleting.value = false
  }
}
</script>

<template>
  <section class="course-page stack">
    <p v-if="error" class="error">Could not load course.</p>

    <article v-if="course" class="card details-card stack">
      <div class="space-between heading-row">
        <h1>{{ course.title }}</h1>
        <span class="muted">By {{ course.owner_name }}</span>
      </div>
      <p class="description">{{ course.description }}</p>

      <div v-if="isOwner" class="row">
        <NuxtLink class="button" :to="`/courses/edit/${course.id}`">Edit</NuxtLink>
        <button class="button danger" type="button" :disabled="deleting" @click="onDelete">
          {{ deleting ? 'Deleting...' : 'Delete' }}
        </button>
      </div>

      <p v-if="deleteError" class="error">{{ deleteError }}</p>
    </article>

    <button class="button secondary" type="button" @click="refresh">Refresh</button>
  </section>
</template>

<style scoped>
.course-page {
  gap: 1.1rem;
}

.details-card {
  padding: clamp(1.1rem, 2.2vw, 1.5rem);
}

.heading-row {
  align-items: baseline;
}

.description {
  color: #475569;
  line-height: 1.6;
}
</style>
