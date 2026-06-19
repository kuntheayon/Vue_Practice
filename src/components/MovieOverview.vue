<!-- <script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { movies } from '../data/movies'

const route = useRoute()

const movie = computed(() =>
  movies.find(
    m => m.id === Number(route.params.id)
  )
)
</script>

<template>
  <div>
    <h3>Overview</h3>

    <p>{{ movie?.overview }}</p>
  </div>
</template> -->