import { db } from "@/firebase/config"
import { ref } from 'vue'


   let UseCollection =(collection)=>{

    let error=ref(null)

   let addDoc=async(doc)=>{
    try {
        // console.log(collection)
       await  db.collection(collection).add(doc)
        // console.log(doc)
    } catch (error) {
        // console.log(error.message)
    }
   }

   return {error,addDoc}
}

export default  UseCollection;