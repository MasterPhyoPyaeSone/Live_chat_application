<template>
    <h2>Login</h2>
    <form @submit.prevent="login">
       
        <input type="email" placeholder="email" v-model="email">
        <input type="password" placeholder="password" v-model="password">
        <div class="error" v-if="error">{{error}}</div>
        <button>Login</button>
    </form>
  </template>
  
  <script>
import UseSignIn from '../composable/UseSignIn.js';
import { ref } from 'vue';


   export default{
     setup(props,context){
        let email=ref("")
        let password=ref("")
       


        let {error,checkLogIn}=UseSignIn()
       console.log(error)
        let login=async()=>{
            let res=await checkLogIn(email.value,password.value)
            console.log(res)
            if(res){
              context.emit("GoSignIn")
            }
        }


        return {error,login,email,password,checkLogIn}

     }

   }
  </script>
  
  <style>
  
  </style>