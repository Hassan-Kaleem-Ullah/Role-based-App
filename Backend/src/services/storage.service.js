const ImageKit = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,

});

async function uploadFile(file) {

  const response = await client.files.upload({
    file,
    fileName: 'music' + Date.now(),
    folder: 'musics/music'
  });

  return response;

}

module.exports = uploadFile;
