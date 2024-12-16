<template>
    <form>
  <div>
    <input
      type="search"
      id="mySearch"
      name="q"
      placeholder="Search for…"
      @input="search"      
     />   
  </div>
</form>
</template>

<script>
export default {
 methods: {
    search (e) {
        this.$emit('search', e.target.value)
    }
}
}
</script>

