import { auth } from "@/firebase/config";
import { ref } from "vue";


let error=ref(null);

let createAccount=async(email,password,displayName)=>{
    try {
        let res=await auth.createUserWithEmailAndPassword(email,password)
       if(!res){
        throw new Error("please try again")
       }
       res.user.updateProfile({displayName:displayName})
       return res;
    } catch (error) {
        error.value=error.message
    }
}





let UseSignUp=()=>{
    return {error,createAccount}
}

export default UseSignUp;