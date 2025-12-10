import { Client, Storage, Permission, Role } from "appwrite";
import appwriteLink from "../appwriteLink";
class FileService{
    client=new Client()
    storage;
    constructor(){
        this.client.setEndpoint(appwriteLink.appwriteURL)
                   .setProject(appwriteLink.appwriteProject)
        this.storage=new Storage(this.client)
    }
    async addFile(id,file){
        console.log(appwriteLink.appwriteBucket)
        try{
            const result=await this.storage.createFile({
                bucketId:appwriteLink.appwriteBucket,
                fileId:id,
                file
            })
            console.log("add file success hua")
        }
        catch(error){
            console.log("add file me error aaya",error)
        }
    }
     getFile(id){
        try{
            const result = this.storage.getFileView({
                bucketId:appwriteLink.appwriteBucket,
                fileId:id
            })
            console.log("get file success hua")
            return result
        }
        catch(error){
            console.log("delete file success hua")
        }
    }
    async deleteFile(id){
        try{
            const result=await this.storage.deleteFile({
                bucketId:appwriteLink.appwriteBucket,
                fileId:id
            })
            console.log("deletfile success hua")
        }
        catch(error){
            console.log("deletefile fail hua")
        }
    }
}
const fileService=new FileService()
export default fileService