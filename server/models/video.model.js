import mongoose from "mongoose";

const VideoSchema = new mongoose.Schema(
  {
    videoId: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", VideoSchema);
export default Video;