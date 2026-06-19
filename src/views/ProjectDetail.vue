<script setup>
import {useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
    <h1>Project Details</h1>
    <p>
        Project ID: {{ route.params.id }}
    </p>
</template>
