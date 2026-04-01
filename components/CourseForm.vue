<script setup lang="ts">
const props = defineProps<{
  initial?: {
    title: string
    description: string
  }
  loading?: boolean
  error?: string
  submitText?: string
}>()

const emit = defineEmits<{
  submit: [payload: { title: string, description: string }]
}>()

const title = ref(props.initial?.title ?? '')
const description = ref(props.initial?.description ?? '')

function onSubmit() {
  emit('submit', {
    title: title.value,
    description: description.value
  })
}
</script>

<template>
  <form class="card stack" @submit.prevent="onSubmit">
    <div class="stack">
      <label for="title">Title</label>
      <input id="title" v-model="title" class="input" type="text" required minlength="3" maxlength="150" />
    </div>

    <div class="stack">
      <label for="description">Description</label>
      <textarea
        id="description"
        v-model="description"
        class="textarea"
        required
        minlength="10"
        maxlength="5000"
      />
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <button class="button submit-btn" type="submit" :disabled="loading">
      {{ loading ? 'Saving...' : submitText || 'Save Course' }}
    </button>
  </form>
</template>

<style scoped>
form {
  padding: 1.25rem;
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
