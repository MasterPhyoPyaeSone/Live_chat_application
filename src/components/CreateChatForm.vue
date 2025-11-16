<template>
    <form>
        <textarea
         placeholder="text message and hit enter to send" 
         v-model="message"
         @keypress.enter="handleSubmit"
         ></textarea>
        
    </form>
</template>

<script>
import { ref } from 'vue'
import GetUser from '@/composable/GetUser'
import {timestamp} from '../firebase/config'
import UseCollection from '@/composable/UseCollection'


export default {
   setup(){
    let message=ref("")
    let {user}=GetUser()

    


    let {error,addDoc}=UseCollection("messages");


    let handleSubmit=async()=>{
        let chat={
            message:message.value,
            name:user.value.displayName,
            created_up:timestamp()
        }
         
        message.value=""
       await addDoc(chat)

       
    }
    return {message,handleSubmit,error,addDoc}

   }
}
</script>

<style>
      form {
        margin: 10px;
      }
      textarea {
        width: 100%;
        max-width: 100%;
        margin-bottom: 6px;
        padding: 10px;
        box-sizing: border-box;
        border: 0;
        border-radius: 20px;
        font-family: inherit;
        outline: none;
      }
</style>