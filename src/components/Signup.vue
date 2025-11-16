<template>
    <h2>Sign Up</h2>
    <form @submit.prevent="signUp">
        <input type="text" placeholder="display name" v-model="displayName" required>
        <input type="email" placeholder="email" v-model="email" required>
        <input type="password" placeholder="password" v-model="password" required>
        <div v-if="error" class="error">
         {{ error }}
        </div>
        <button>Sign Up</button>
    </form>
  </template>
  
  <script>

import { ref } from 'vue'
import UseSignUp from "../composable/UseSignUp.js"

  export default {
    setup(props,context){
        let displayName=ref("")
        let email=ref("")
        let password=ref("")
       
       let {error,createAccount}=UseSignUp()
     
       let signUp=async()=>{
       let res=await createAccount(email.value,password.value,displayName.value)
       console.log(res)
        if(res){
          context.emit("GoSignIn")
          // console.log("gg")
        }
       }
        return {signUp,displayName,email,password,error,createAccount}
      
    }
  }
  </script>
  
  <style>
  
  </style>