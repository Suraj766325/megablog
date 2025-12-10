import { createSlice } from "@reduxjs/toolkit";

const user=createSlice({
    name:"user",
    initialState:{
        status:false,
        userData:null
    },
    reducers:{
        login:(state,action)=>{state.status=true,state.userData=action.payload},
        logout:(state)=>{state.status=false,state.userData=null}
    }
})
export default user.reducer
export const {login,logout}=user.actions