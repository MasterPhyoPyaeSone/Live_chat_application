import { ref } from "vue"
import { auth } from '@/firebase/config'



let GetUser=()=>{
    
let user =ref(auth.currentUser)

auth.onAuthStateChanged((_user)=>{
    // console.log(_user.displayName)
    user.value=_user
})

 return {user};
}

export default GetUser;