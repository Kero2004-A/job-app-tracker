import mongoose,{Schema,Document} from "mongoose";

export interface IBoard extends Document {
  name: string;
 userId: string;
 columns: mongoose.Types.ObjectId[];
 createdAt: Date;
 updatedAt: Date;

}

const boardSchema: Schema<IBoard> = new Schema(
  {
    name: { type: String, required: true },
    userId: { type: String, required: true,index: true },
    columns: [{ type: Schema.Types.ObjectId, ref: "Column" }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },{
    timestamps: true,
  }
);

export default mongoose.models.Board || mongoose.model<IBoard>("Board", boardSchema);

