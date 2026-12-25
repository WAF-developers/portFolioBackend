const Project = require('../model/projects.model')
let myprojects = [{
  id : 1,
  title : "ShambaAI",
  desc : "Crop pest and disease detector.A farmer uploads image of affected crop and the diagnosis is done.",
  link : 'https://clad-code.github.io/shambaAI/frontend/crop-check.html'
},{
  id : 2,
  title : "ShopEase",
  desc : "An online store.A customet adds to cart and places an order and the order is delived.",
  link : 'https://clad-code.github.io/ShopEase'
},{
  id : 3,
  title : "Chatbot",
  desc : "LLMs design chatbot that is able to respond to user questions",
  link : 'https://clad-code.github.io/Chatbot'
},{
  id : 4,
  title : "WeatherApp",
  desc : "Weather app where a user enter city name and get weather details.",
  link : 'https://clad-code.github.io/WeatherApp'
}]

const getProjects = async (req,res) => {
  try {
    const projects = await Project.find()
    res.status(200).json({
      success : true,
      projects
    })
  } catch (error) {
    res.status(500).json({
      success : false,
      message : 'Error fetching projects'
    })
  }
}

const addProjects = async (req,res) => {
  try{
    const project = await Project.create(req.body)
    res.status(201).json({
    success : true,
    project
  })

  }catch(error){
    res.status(500).json({
      success : false,
      message : 'Error adding project'
    })
  }
}

const deleteProject = async (req,res) => {
  const { id } = req.params
  try {
    await Project.findByIdAndDelete(id)
    res.status(200).json({
      success : true,
      message : 'Project deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success : false,
      message : 'Error deleting project'
    })
  }
}

module.exports = {
  getProjects,addProjects,deleteProject
}