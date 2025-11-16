<template>
   <div class="container">
        <Navbar></Navbar>
        <ChatWindow></ChatWindow>
        <CreateChatForm></CreateChatForm>
       
    </div>
</template>

<script>
import ChatWindow from '../components/ChatWindow'
import CreateChatForm from '../components/CreateChatForm'
import { watch } from 'vue'
import Navbar from '../components/Navbar'
import GetUser from '../composable/GetUser'
import { useRouter } from 'vue-router'
export default {
  components: {
    ChatWindow,
    CreateChatForm, Navbar },

  setup(){
    let router=useRouter()
    let {user}=GetUser()
    watch(user,()=>{
      if(!user.value){
          router.push('/')
      }
    })


    return {user}
  }

}
</script>

<style>

</style>