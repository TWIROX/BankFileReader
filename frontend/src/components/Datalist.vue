<template>
  <div>
    <h2>Data from MySQL</h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }} <!-- adjust based on your table columns -->
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'DataList',
  data() {
    return {
      items: []
    }
  },
  mounted() {
    axios.get('http://localhost:3000/api/data')
      .then(response => {
        this.items = response.data
        console.log('Data received:', this.items)
      })
      .catch(error => console.error('Error:', error))
  }
}
</script>