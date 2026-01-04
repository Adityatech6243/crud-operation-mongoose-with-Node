// handling the buisness logic and do the intraction with user model 

const users=require('../model/userModel.js');

const saveUser= async(req ,res)=>{
    try{
      const AlreadyUser= await users.findOne({email:req.body.email});
      if(AlreadyUser){
        return res.status(400).json({msg:"user already exists"})
      } 
      const newUser= new users({
        name:req.body.name,
        email:req.body.email, 
        age:req.body.age
      });
      await newUser.save();
      res.status(201).json({msg:"user created successfully", newUser})
}
catch(err){
  res.status(500).json({msg:"internal server error",err})
}
}



//show all users

const showusers= async(req, res)=>{
  try{
    const allUsers= await users.find({});
    res.status(200).json({msg:"all users fetched successfully", allUsers})

  }
  catch(err){
    res.status(500).json({msg:"internal server error",err})
  }
}


//update users

const updateUser= async(req, res)=>{
  try{
    const id=req.params.id;
const update=await users.findByIdAndUpdate(id, req.body,{new:true});
res.status(200).json({msg:"user updated successfully", update})   


  }
  catch(err){
    res.status(500).json({msg:"user not updated"})
  }
}



  const fetch= async(req , res)=>{
     try{

       res.send("user fetch api working")
     }
     catch(err){
        res.status(500).json({msg:"internal server error",err})
     }
    };


    //delete user

    const deleteUser=async(req, res)=>{
      try{
        const id=req.params.id;
        await users.findByIdAndDelete(id);
        res.status(205).json({msg:"user deleted successfully"})

      }
      catch(err){
        res.status(500).json({msg:"user not deleted", err})
      }

    }

    module.exports={fetch ,saveUser , showusers ,updateUser, deleteUser};