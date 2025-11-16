<template>
    <div class="chat-window">
        <div class="messages" ref="msgBox">
            <div class="single" v-for="msg in FormatMessage" :key="msg.id" >
               
                <div class="left" v-if="user ===  msg.name " >
                <span class="created-at">{{ msg.created_up}}</span>
                <span class="name">{{ msg.name}}</span>
                <span class="message">{{ msg.message }} </span>
                </div>

                <div class="right" v-else>
                <span class="created-at">{{ msg.created_up}}</span>
                <span class="name">{{ msg.name}}</span>
                <span class="message">{{ msg.message }} </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { auth, db } from '@/firebase/config'
import { computed, onUpdated, ref } from 'vue'
import { formatDistanceToNow } from "date-fns"


export default {

  setup(){
    let messages=ref([])
    let msgBox=ref("")
    let user=ref("")
    
    if(user){
      user.value=auth.currentUser.displayName
    }

    // console.log(user)

    onUpdated(()=>{
      msgBox.value.scrollTop=msgBox.value.scrollHeight
      // console.log(msgBox.value.scrollHeight)
    })
    
    let FormatMessage=computed(()=>{
      return messages.value.map((msg)=>{
        // console.log(msg.created_up.toDate())
        let formatTime=formatDistanceToNow(msg.created_up.toDate())
        // console.log(formatTime)
        return{...msg,created_up:formatTime}

      })
    })

    db.collection("messages").orderBy("created_up").onSnapshot((snap)=>{
      let results=[]
      snap.docs.forEach((doc)=>{
        let document={id:doc.id,...doc.data()}
        doc.data().created_up &&  results.push(document)
      })
      messages.value = results
    })
   
   return {messages,FormatMessage,msgBox,user}
  }
}
</script>

<style>
     .chat-window {
        background: #fafafa;
        padding: 30px 20px;
      }
      .single {
        margin: 18px 0;
      }
      .created-at {
        display: block;
        color: #999;
        font-size: 12px;
        margin-bottom: 4px;
      }
      .name {
        font-weight: bold;
        margin-right: 6px;
      }
      .messages {
        max-height: 400px;
        overflow: auto;
      }
      .left{
        margin-left: 600px
      }
      .right{
        margin-left: 100px
      }
</style>