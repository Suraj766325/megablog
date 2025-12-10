import { Client, Account ,ID} from "appwrite";
import appwriteLink from "../appwriteLink";
class AuthService{
    client=new Client()
    account
    constructor(){
        this.client.setEndpoint(appwriteLink.appwriteURL)
                   .setProject(appwriteLink.appwriteProject)
        this.account=new Account(this.client)
    }
    async signup(email,password,name){
        try{
            await this.account.create({
                userId:ID.unique(),
                email,
                password,
                name
            })
            console.log("account creation successful")
        }catch(error){
            console.log("account creation failed")
        }
    }
    async Login(email,password){
        try{
            console.log(email,password)
            const result=await this.account.createEmailPasswordSession({
                email,
                password
            })
            console.log("login successful",result) 
            return await this.getUser()
        }
        catch(error){
            console.log("login failed",)
        }
    }
    async logout(){
        try{
            const result= await this.account.deleteSessions()
            console.log("session delete hua")
            return result
        }
        catch(error){
            console.log("session deletion failed")
        }
    }
    async getUser(){
        try{
            const result =await this.account.get()
            console.log("get user mila")
            return result
        }
        catch(error){
            console.log("get user failed")
            throw error
        }
    }
}
const authService= new AuthService()
export default  authService