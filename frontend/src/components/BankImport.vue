<template>
    <form @submit.prevent="sendFile" enctype="multipart/form-data" v-if="isOpen" class="modal-overlay">

        <div v-if="message"
            :class="`message ${error ? 'is-danger' : 'is-success'}`"
        >
            <div class="message-body">{{message}}</div>
        </div>
        <div class="field">        
            <label for="file" class="label">Upload File</label>
            <input
                type="file"
                ref="file"
                @change="selectFile"
                accept=".csv,text/csv,application/vnd.ms-excel,application/csv,application/x-csv,text/x-csv"
            />         
        </div>        
        <button @click="$emit('close')">close</button>
        <div class="field">
            <button class="button">Send</button>
        </div>        
    </form>   
</template>

<script>
import axios from 'axios'
export default {
    name: 'BankImport',
    data() {
        return {
            file: "",
            message: "",
            error: false
        }
    },
    methods: {
        selectFile (){
            this.file = this.$refs.file.files[0];
            this.error = false;
            this.message = ""
        },

        async sendFile (){
            const formData = new FormData (); // we cannot just send the file over api, because we are using
            //multipart formdata. We create a javascript formdata object for this.
            formData.append('file', this.file); //we append the formdata data object with a name and the file

            try {
                await axios.post('/api/upload', formData);
                this.message= "file has been uploaded"
                this.file =""
                this.error = false
            } catch(err){
                this.message ="Something went wrong"
                console.log(err)
                this.error= true
            }
        }
    },    

    props: {
        isOpen: Boolean
    }
}
</script>
