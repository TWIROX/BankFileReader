<template>
    <!--Start Date -->
  <div class="d-flex">
    <v-menu :close-on-content-click="closeOnContentClick">
        <template #activator="{ props }">
            <v-text-field 
                v-bind="props" 
                label = "From date"
                prepend-icon = "mdi-calendar"                
                v-model="formattedStartDate /* This is the formatted date we want to show in the text field */" 
                class="mr-2"
                             
            />
        </template>
        <v-date-picker
            v-model="startDate /* In the datepicker we don't store the formatted date */"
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
            closeOnContentClick: false // this is a specific property for v-menu items. Set to false to avoid closing the menu when clicking inside the datepicker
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
