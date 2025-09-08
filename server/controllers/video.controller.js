import Video from "../models/video.model.js";
import { fetchYouTubeMetadata } from "../Utils/youtubeUtils.js"
import { ApiResponse } from "../Utils/ApiResponse.js"

export const getVideoIds = async (req, res) => {
    try {
        const response = await Video.find({}).lean();
        const videoIds = response.map(item => item.videoId);
        const metadataMap = await fetchYouTubeMetadata(videoIds);
        
        res.status(200).json(new ApiResponse(200, metadataMap, "Data fetched successfully!"));
    } catch (error) {
        console.log(error);
        res.status(500).json(new ApiResponse(500, [], "Failed to fetch Data"));
    }
}