<template>
    <form @submit.prevent="sendFile" enctype="multipart/form-data" v-if="isOpen" class="modal-overlay">
        <div class="field">        
            <label for="file" class="label">Upload File</label>
            <input
                type="file"
                ref="file"
                @change="selectFile"
            />         
        </div>
        <button @click="$emit('close')">close</button>
        <div class="field">
            <button class="button is-info">Send</button>
        </div>
    </form>   
</template>

<script>
import axios from 'axios'
export default {
    name: 'BankImport',
    data() {
        return {
            file: ""
        }
    },
    methods: {
        selectFile (){
            this.file = this.$refs.file.files[0]
        },

        async sendFile (){
            const formData = new FormData (); // we cannot just send the file over api, because we are using
            //multipart formdata. We create a javascript formdata object for this.
            formData.append('file', this.file); //we append the formdata data object with a name and the file

            try {
                await axios.post('/api/upload', formData)
            } catch(err){
                console.log(err)
            }
        }
    },    

    props: {
        isOpen: Boolean
    }
}
</script>
