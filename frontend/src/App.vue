<template>
  <v-app>
    <v-main>
      <Datalist/>
    </v-main>
  </v-app>
</template>

<script>
import Datalist from '@/components/Datalist.vue'

export default {
  name: 'App',

  components: {
    Datalist,
  },

  data: () => ({
    //
  }),
}
</script>
