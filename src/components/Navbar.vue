<template>
    <nav v-if="user">
        <div>
            <p>Hi {{ user.displayName }} </p>
            <p class="email">logged in as {{ user.email }}</p>
        </div>
        <button @click="logout">Logout</button>
    </nav>
  </template>
  
  <script>
import { auth } from '@/firebase/config'
import {useRouter} from 'vue-router'
import GetUser from '../composable/GetUser.js'

  export default {
    setup(){

        
        let router = useRouter()
        let {user} = GetUser()


        let logout=async()=>{
          try {
            await auth.signOut();
            router.push('/')
            console.log("user logged out")
          } catch (error) {
            console.log(error.message)
          }
        }


        return {logout,user}
    }
  }
  </script>
  
  <style>
       nav {
          padding: 20px;
          border-bottom: 1px solid #eee;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        nav p {
          margin: 2px auto;
          font-size: 16px;
          color: #444;
        }
        nav p.email {
          font-size: 14px;
          color: #999;
        }
  </style>