<template>
  <div>
    <h2>My Bank Transactions</h2>
    
    <table class="items-table">
      <thead>
        <tr>
           <th>Naam</th>
           <th>Uitvoeringsdatum</th>
           <th>Bedrag</th>
           <th>Rekeningnummer</th>
           <th>Tegenpartij</th>
           
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{item.name}}</td>
          <td>{{formatDate(item.Uitvoeringsdatum)}}</td>
          <td class="amount-style">
          {{item.Bedrag}}
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td></td>
          <td></td>
          <td class="amount-style" :class="{'positive': totalBalance > 0, 'negative': totalBalance< 0}">
          {{totalBalance}}
          </td>
        </tr>
      </tfoot>
    </table>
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

  methods: {
    formatDate(date){
      if (!date) return ''
      return new Date(date).toLocaleDateString('nl-NL')
    }
  },

  computed: {
    totalBalance() {
      return this.items
      .reduce((sum, item)=>{
       const amount = parseFloat(item.Bedrag)
        return sum + amount
      }, 0)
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

<style scoped>
.items-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th, td {
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
}

th, tfoot {
  background-color: #f4f4f4;
  font-weight: bold;
}

tr:hover {
  background-color: #f8f8f8;
}

.positive {
  color: green;
  
}

.negative {
  color: red;
  
}

.amount-style {
  text-align: right;
}
</style>