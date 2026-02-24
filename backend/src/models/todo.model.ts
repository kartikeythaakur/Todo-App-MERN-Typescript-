import mongoose, {Document , Schema} from "mongoose";

export interface ITodoDocumnet extends Document{
  desc: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TodoSchema = new Schema<ITodoDocumnet>(
  {
    desc:{
      type : String,
      required : [true,"description is required",],
      trim : true,
      maxlength : [100, "description can't exceeds 100 characters"]
    },
    isCompleted: {
      type : Boolean,
      default : false,
    },
  },{
    timestamps : true
  }
)

const Todo =  mongoose.model<ITodoDocumnet>("Todo",TodoSchema);
export default Todo;



// Why Document: Mongoose documents have extra methods like .save(), .remove()
// By extending both ITodo and Document, your model gets both your fields AND mongoose methods