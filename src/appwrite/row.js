import { Client, TablesDB, Permission, Query, ID } from "appwrite";
import appwriteLink from "../appwriteLink";
class RowService {
  client = new Client();
  tableDb;
  constructor() {
    this.client
      .setEndpoint(appwriteLink.appwriteURL)
      .setProject(appwriteLink.appwriteProject);
    this.tableDb = new TablesDB(this.client);
  }
  async addRow(title, active, discription, userId,slug) {
    console.log(title, active, discription, userId,slug)
    try {
      const result = await this.tableDb.createRow({
        databaseId: appwriteLink.appwriteDb,
        tableId: appwriteLink.appwriteTable,
        rowId: ID.unique(),
        data: {
          title,
          active,
          discription,
          userId,
          slug
        },
      });
      console.log("create row success");
    } catch (error) {
      console.log("create row fail hua",error);
    }
  }
  async getRow() {
    try {
      const result = await this.tableDb.listRows({
        databaseId: appwriteLink.appwriteDb,
        tableId: appwriteLink.appwriteTable,
        queries:[
            Query.equal('active',['active',])
        ]
        })
      console.log("get row success");
      return result;
    } catch (error) {
      console.log("get row me error aaya");
    }
  }
  async deleteRow(id){
    try{
        const result=await this.tableDb.deleteRow({
            databaseId:appwriteLink.appwriteDb,
            tableId:appwriteLink.appwriteTable,
            rowId:id
        })
        console.log("delete row success hua")
    }
    catch(error){
        console.log("delete row me error aaya")
    }
  }
}
const rowService = new RowService();
export default rowService;
