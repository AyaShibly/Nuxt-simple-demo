<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
  layout: 'dashboard'
})

const loading = ref(false)
const error = ref('')

async function onSubmit(payload: { title: string, description: string }) {
  loading.value = true
  error.value = ''

  try {
    const response = await $fetch<{ course: { id: number } }>('/api/courses', {
      method: 'POST',
      body: payload
    })

    await navigateTo(`/courses/${response.course.id}`)
  }
  catch (err: any) {
    error.value = err?.data?.statusMessage || 'Could not create course'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="editor-page stack">
    <h1>Create Course</h1>
    <CourseForm :loading="loading" :error="error" submit-text="Create Course" @submit="onSubmit" />
  </section>
</template>

<style scoped>
.editor-page {
  width: min(680px, 100%);
}
</style>
