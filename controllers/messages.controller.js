const Message = require('../model/messages.model')  
let messages = [{
  id : 1,
  user : "Arnold Okelo",
  email : "arnoldokelo@gmail.com",
  message : "Good job .Am intrested to join the group.",
  status : "unread"
}]


const sentMessages =  async (req,res) => {
  try{
    const newMessage = await Message.create(req.body)
    res.status(201).json({
      success : true,
      message : newMessage
    })
  }catch(error){
    res.status(500).json({
      success : false,
      message : 'Error sending message'
    })
  }
}

const getMessages =async (req,res)=>{
  try{
    const messages = await Message.find()
    res.status(200).json({
      success : true,
      messages
    })
  }catch(error){
    res.status(500).json({
      success : false,
      message : 'Error fetching messages'
    })
  }
}

const deleteMessage = async (req,res) => {
  const { id } = req.params
  try {
    await Message.findByIdAndDelete(id)
    res.status(200).json({
      success : true,
      message : 'Message deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success : false,
      message : 'Error deleting message'
    })
  }
}

module.exports = {
  sentMessages,getMessages,deleteMessage
}