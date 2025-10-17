<script setup>
import { Link, Head } from '@inertiajs/vue3'

</script>

<template>
  <Head>
    <title>Listing App</title>
    <meta head-key="desc" name="description" content="This is default Description" />
  </Head>

  <header class="bg-gray-500 text-white p-4">
    <nav class="flex items-center justify-between p-4 max-w-screen-lg mx-auto">
      <div class="space-x-6">
        <Link :href="route('home')">Home</Link>
      </div>
      <div class="space-x-6">
        <Link :href="route('register')">Register</Link>
      </div>
    </nav>
  </header>

  <main class="p-4">
    <slot />
  </main>
</template>
