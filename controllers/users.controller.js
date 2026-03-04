
import usersModel from '../model/users.model.js'


let usersLogin = async (req,res, next)=>{
    try {
       let user = req.user
       res.json({
            status: "success",
            message: "user loged",
            data: user

       })
    } catch (error) {
        throw error
    }
}

let usersRegister = async(req,res,next)=>{
    try {
        let users = new usersModel({
            ...req.body
        })
        await users.save()
        res.json({
            status: "success",
            message: "user created",
            data: users
        })

    } catch (error) {
        throw error
    }

}

let getAllUsers = async (req,res,next)=>{
    let users = await usersModel.find()
    res.json({
        status: "success",
        message: "all users", 
        users: users
    })
}

export {usersLogin, usersRegister, getAllUsers}