const User = require('../model/usersmodel')
const getUsers = async (req,res) =>{
  try {
    const users = await User.find()
    res.status(200).json({
      success : true,
      users
    })
  } catch (error) {
    res.status(500).json({
      success : false,
      message : 'Error fetching users'
    })
  }
}

const addUser = async (req,res) =>{
  try{
    const user = await User.create(req.body)
    res.status(201).json({
      success : true,
      user
    })
  }catch(error){
    res.status(500).json({
      success : false,
      message : 'Error adding user'
    })
  }
}

const deleteUser =   async (req,res) => {
  const { id } = req.params
  try {
    await User.findByIdAndDelete(id)
    res.status(200).json({
      success : true,
      message : 'User deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success : false,
      message : 'Error deleting user'
    })
  }
}


module.exports = {
  getUsers,addUser,deleteUser
}