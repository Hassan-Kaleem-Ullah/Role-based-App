import axios from "axios";

export async function getMusic() {

    const response = await axios.get(
        '/api/music/getMusic',
        {
            withCredentials: true
        }

    )

    return response.data;

}

export async function uploadMusic(uploadData) {

    const response = await axios.post(
        '/api/music/uploadMusic',
         uploadData,
        {
            withCredentials: true
        }

    )
    
    return response;

}