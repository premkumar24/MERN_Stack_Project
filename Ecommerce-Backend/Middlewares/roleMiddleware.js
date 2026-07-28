const roleMiddelware = (requiredRole) => (req,res,next) =>{
    if(!req.user){
        return res.status(403).json({message : "User not Authorized"});
    }
    else if(req.user.role != requiredRole){
        return res.status(403).json({message : "Access Denied, Role Mismatch"});
    }
        next();
}

module.exports = roleMiddelware;