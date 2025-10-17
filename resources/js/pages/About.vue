<script setup>

defineProps({
    user : String
})


</script>

<template>
  <Head title="About" />
  <div>
    <h1 class="text-center">Home Page {{user}}</h1>
  </div>
</template> 