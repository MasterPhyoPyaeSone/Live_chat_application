import { auth } from "@/firebase/config";
import { ref } from "vue";


let error=ref(null);

let checkLogIn=async(email,password)=>{
       try {
        let res= await auth.signInWithEmailAndPassword(email,password)
        if(!res){
            throw new Error("Email is Wrong")
        }
       
        return res;

       } catch (err) {
        error.value=err.message;
       }
}


let UseSignIn=()=>{
    return {error,checkLogIn}
}

export default UseSignIn;