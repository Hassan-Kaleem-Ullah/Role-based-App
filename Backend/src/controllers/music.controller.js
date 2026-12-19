const musicModel = require("../models/music.model");
const uploadFile = require("../services/storage.service");

async function uploadMusic(req, res) {

  try {

    const { title } = req.body;
    const by = req.user.id;

    const file = req.file;

    if(!file) {
        return res.status(400).json({
            msg: 'File is missing'
        })

    }

    const response = await uploadFile(file.buffer.toString("base64"));

    await musicModel.create({

      title,
      by,
      musicUrl: response.url,
    });

    res.status(201).json({
      msg: "Music uploaded successfully",

    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
        msg: 'Internal server error'
    })

  }

}

async function getMusic(req, res) {
    
    try {
        const dbMusic = await musicModel.find().populate('by', 'username');

    return res.status(200).json({
        msg: 'All your musics',
        dbMusic
    })
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        msg: 'Internal server error'
      })  
    }

}

module.exports = { uploadMusic, getMusic };
