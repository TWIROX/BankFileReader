<template>
  <div>
    <h2>My Bank Transactions</h2>
    <div :class="{ 'table-container': true, 'dimmed': showModal}">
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
          <button @click="showModal= true">Import transactions</button>
        </tfoot>
      </table>
    </div>
    <BankImport
      :isOpen="showModal"
      @close="showModal = false"
    />
  </div>
</template>

<script>
import axios from 'axios'
import BankImport from './BankImport.vue'

export default {
  name: 'DataList',
  components: {
    BankImport
  },
  data() {
    return {
      items: [],     
      showModal: true //start with Modal visible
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

.modal-overlay {
  background: rgba(199, 194, 194, 0.5);
  margin-left: 150px;
  height: 70%;
  width:70%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.table-container {
  opacity: 1;
  transition: opacity 0.3s ease;
}

.dimmed{
  opacity: 0.4
}
</style>