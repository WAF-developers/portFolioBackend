const Member = require("../model/members.model");
const members = [{
  id : 1,
  username : "clad",
  name : "Arnold Okelo",
  role : "Software Engineer",
  profile : "link"
},{
  id : 2,
  username : "wendo",
  name : "William Wendo",
  role : "Software Engineer",
  profile : "link"
},{
  id : 3,
  username : "Lwambo",
  name : "Frankline Onyango",
  role : "Cyber security",
  profile : "link"
},{
  id : 4,
  username : "becky",
  name : "Becky Shania",
  role : "Software Engineer",
  profile : "link"
},{
  id : 5,
  username : "anne",
  name : "Anne ",
  role : "Software Engineer",
  profile : "link"
}]

const getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.status(200).json({
      success: true,
      members
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching members",
      error: error.message
    });
  }
}

const addMember = async (req, res) => {
  try {
    const { username, name, role, profile } = req.body;
    const member = await Member.create(req.body);

    res.status(201).json({
      success: true,
      message : "Member added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding member",
      error: error.message
    });
  }
}

module.exports = { getMembers, addMember };