import usersModel from "../model/users.model.js"

export const basicAuth = async (req,res,next)=>{
    try {
        let authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith('Basic')){
            return res.status(401).json({
                status: "failed auth",
                message: "Authorezation majburiy"
            })
        }

        const base64 = authHeader.split(' ')[1]
        const decoded = Buffer.from(base64, 'base64').toString('ascii')
        const [username, password] = decoded.split(':')

        const user = await  usersModel.findOne({username})

        if(!user || user.password != password){
            return res.status(401).json({
                status: "failed",
                message: "Parol yoki username xato"
            })
        }
        req.user = user
        next()
    } catch (error) {
        throw error
    }
}


export const isAdmin = async(req, res, next)=>{
    try {
        if(req.user && req.user.role == 'admin'){
            next()
        }else{
            res.status(403).json({
                message: "Bu faqat adminga accessed"
            })
        }

        
    } catch (error) {
        throw error
    }
}

