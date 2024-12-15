<template>
    <!--Start Date -->
  <div class="d-flex">
    <v-menu :close-on-content-click="closeOnContentClick">
        <template #activator="{ props }">
            <v-text-field 
                v-bind="props" 
                label = "From date"
                prepend-icon = "mdi-calendar"
                v-model="formattedStartDate"
                class="mr-2"                 
            />
        </template>
        <v-date-picker
            v-model="startDate"
            @update:model-value="updateDateRange"
            show-adjacent-months
            multiple-calendars
            width="400"
        />
    </v-menu>
    <!-- End Date -->
    <v-menu :close-on-content-click="closeOnContentClick">
        <template #activator="{ props }">
            <v-text-field 
                v-bind="props"
                label="To date"
                prepend-icon="mdi-calendar"
                v-model="formattedEndDate"
            />
        </template>
        <v-date-picker
            v-model="endDate"
            @update:model-value="updateDateRange"
            :min="startDate"
            show-adjacent-months
            multiple-calendars
            width="400"
        />
    </v-menu>
  </div>
</template>

<script>
import format from 'date-fns/format'

 export default {
    data () {
        return {
            startDate: null,
            endDate: null,
            closeOnContentClick: false
        }
    },
    computed :{
        formattedStartDate () {
            return this.startDate ? format (this.startDate,'dd/MM/yyyy') : ""
        },
        formattedEndDate () {
            return this.endDate ? format (this.endDate,'dd/MM/yyyy') : ""
        },
    },
    methods: {
        updateDateRange(){
            this.$emit('date-range-selected', {
                start: this.startDate,
                end: this.endDate
            })
        }
    }
 }
</script>
