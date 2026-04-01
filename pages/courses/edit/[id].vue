<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'dashboard'
})

const route = useRoute()
const { user } = useAuth()

const { data, error } = await useAsyncData(`course-edit-${route.params.id}`, async () => {
  return $fetch<{ course: { id: number, title: string, description: string, user_id: number } }>(`/api/courses/${route.params.id}`)
})

const loading = ref(false)
const saveError = ref('')

const initial = computed(() => {
  if (!data.value?.course) {
    return { title: '', description: '' }
  }

  return {
    title: data.value.course.title,
    description: data.value.course.description
  }
})

const isOwner = computed(() => data.value?.course && user.value && data.value.course.user_id === user.value.id)

watchEffect(async () => {
  if (data.value?.course && user.value && data.value.course.user_id !== user.value.id) {
    await navigateTo(`/courses/${route.params.id}`)
  }
})

async function onSubmit(payload: { title: string, description: string }) {
  loading.value = true
  saveError.value = ''

  try {
    await $fetch(`/api/courses/${route.params.id}`, {
      method: 'PUT',
      body: payload
    })

    await navigateTo(`/courses/${route.params.id}`)
  }
  catch (err: any) {
    saveError.value = err?.data?.statusMessage || 'Could not update course'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="editor-page stack">
    <h1>Edit Course</h1>

    <p v-if="error" class="error">Could not load course data.</p>

    <CourseForm
      v-if="isOwner"
      :initial="initial"
      :loading="loading"
      :error="saveError"
      submit-text="Update Course"
      @submit="onSubmit"
    />
  </section>
</template>

<style scoped>
.editor-page {
  width: min(680px, 100%);
}
</style>
