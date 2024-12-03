<template>
  <div>
<<<<<<< Updated upstream
    <h2>Data from MySQL</h2>
    <ul>
      <li v-for="item in items" :key="item.id">
        {{ item.name }} <!-- adjust based on your table columns -->
      </li>
    </ul>
=======
    <h2>My Bank Transactions</h2>
    <div :class="{ 'table-container': true, 'dimmed': showModal}">
      <table class="items-table">
        <thead>
          <tr>
            <th>Volgnummer</th>
            <th>Uitvoeringsdatum</th>
            <th>Bedrag</th>
            <th>Rekeningnummer</th>
            <th>Tegenpartij</th>
            <th>Naam</th>
            <th>Mededeling</th>
            <th>Details</th>            
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{item.volgnummer}}</td>
            <td>{{formatDate(item.Uitvoeringsdatum)}}</td>
            <td class="amount-style">
            {{item.Bedrag}}
            </td>
            <td>{{item.Rekeningnummer}}</td>
            <td>{{item.Tegenpartij}}</td>
            <td>{{item.Naam}}</td>
            <td>{{item.mededeling}}</td>
            <td>{{item.details}}</td>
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
>>>>>>> Stashed changes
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