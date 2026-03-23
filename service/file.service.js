require("dotenv").config();
const { s3 } = require("../utils/aws-helper");

const uploadFile = async (file) => {
  if (!file) return null;

  const fileName = `${Date.now()}-${file.originalname}`;

  const params = {
    Bucket: process.env.BUCKET_NAME,
    Key: fileName,
    Body: file.buffer,
    ContentType: file.mimetype,
  };

  const data = await s3.upload(params).promise();
  return data.Location;
};

const deleteFile = async (fileUrl) => {
  if (!fileUrl) return;

  const key = fileUrl.split(".amazonaws.com/")[1];

  await s3
    .deleteObject({
      Bucket: process.env.BUCKET_NAME,
      Key: key,
    })
    .promise();
};

module.exports = {
  uploadFile,
  deleteFile,
};
