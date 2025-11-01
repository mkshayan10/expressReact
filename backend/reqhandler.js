import UserSchema from "./models/UserSchema.js";

// Add Employee
export async function TestFunction(req, res) {
  try {
    const data = await UserSchema.create(req.body);
    res.status(201).send({ data });
  } catch (error) {
    res.status(500).send("Something went wrong: " + error);
  }
}

// Get all employees
export async function GetFunction(req, res) {
  try {
    const data = await UserSchema.find({});
    res.status(200).send({ data });
  } catch (error) {
    res.status(500).send("Something went wrong: " + error);
  }
}

export async function getsingleemployee(req, res) {
const{id}=req.params

console.log(id);


  try {
    const data = await UserSchema.findOne({_id:id});
   
 if (data) {
    return res.status(200).send({data:data})
 } else {
    return res.status(400).send("not found")
  
 }
}catch(error){
    return res.status(400).send("somthing went worng"+error)

}
}

// Find one employee
export async function FindFunction(req, res) { 
  const { id } = req.query;
  try {
    const data = await UserSchema.findById(id);
    if (data) res.status(200).send({ data });
    else res.status(404).send("Employee not found");
  } catch (error) {
    res.status(500).send("Something went wrong: " + error);
  }
}

// Update employee
export async function UpdateFunction(req, res) {
  const { id, ...rest } = req.body;
  try {
    const data = await UserSchema.updateOne({ _id: id }, { $set: rest });
    res.status(200).send({ data });
  } catch (error) {
    res.status(500).send("Something went wrong: " + error);
  }
}

// Delete employee
export async function DeleteFunction(req, res) {
  const { id } = req.params;
  try {
    await UserSchema.deleteOne({ _id: id });
    res.status(200).send("Deleted");
  } catch (error) {
    res.status(500).send("Something went wrong: " + error);
  }
}
