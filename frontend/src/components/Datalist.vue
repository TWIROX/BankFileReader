<template>
  <div>
    <SearchBar @search="handleSearch"/>
    <DatePicker @date-range-selected="handleDateRange"/>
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
          <tr v-for="item in filteredItems" :key="item.id">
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
  </div>
</template>

<script>
import axios from 'axios'
import BankImport from './BankImport.vue'
import SearchBar from './SearchBar.vue'
import DatePicker from './DatePicker.vue'


export default {
  name: 'DataList',
  data() {
    return {
      items: [],
      showModal: true,
      searchFilter: "",
      dateRange: {
        start: null,
        end: null
      }
    }
  },
  emits: ['search'],
  components: {
    BankImport,
    SearchBar,
    DatePicker
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('nl-BE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    },
    handleSearch (search) {
      this.searchFilter = search
    },
    handleDateRange (range) {
      this.dateRange = range
    }
  },
  computed: {
    filteredItems() {
      let filtered = this.items


      if (this.searchFilter) {
       filtered = filtered.filter(item => {
          return Object.values(item).some(value => 
            String(value).toLowerCase().includes(this.searchFilter.toLowerCase())    
          );
          });
      }

      if (this.dateRange.start || this.dateRange.end) {
        filtered = filtered.filter(item => {
          const itemDate = new Date(item.Uitvoeringsdatum)
          const startDate = this.dateRange.start ? new Date(this.dateRange.start) : null
          const endDate = this.dateRange.end ? new Date(this.dateRange.end) : null

          if (startDate && endDate) {
            return itemDate >= startDate && itemDate <= endDate
          } else if (startDate) {
            return itemDate >= startDate
          } else if (endDate) {
            return itemDate <= endDate
          }
          return true
        })
      }

      return filtered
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