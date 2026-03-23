const Model = require("../models");
const { uploadFile, deleteFile } = require("../service/file.service");

const Controller = {};

Controller.get = async (req, res) => {
  try {
    const data = await Model.getModels();
    return res.render("index", { data });
  } catch (err) {
    console.error(err);
    res.send("Error");
  }
};

Controller.getOne = async (req, res) => {
  try {
    const data = await Model.getOneModel(req.params.id);
    if (!data) return res.send("Not found");
    return res.render("edit", { data });
  } catch (err) {
    res.send("Error");
  }
};

Controller.post = async (req, res) => {
  try {
    const imageUrl = req.file ? await uploadFile(req.file) : null;

    await Model.createModel({
      ...req.body,
      url_image: imageUrl, 
    });

    return res.redirect("/products");
  } catch (err) {
    console.error("Lỗi khi tạo:", err);
    res.send("Error");
  }
};

Controller.put = async (req, res) => {
  try {
    const { id } = req.params;

    const old = await Model.getOneModel(id);

    let image = old.url_image; 

    if (req.file) {
      image = await uploadFile(req.file);
      if (old?.url_image) await deleteFile(old.url_image); 
    }

    await Model.updateModel(id, {
      ...req.body,
      url_image: image, 
    });

    return res.redirect("/products");
  } catch (err) {
    console.error("Lỗi khi cập nhật:", err);
    res.send("Error");
  }
};

Controller.delete = async (req, res) => {
  try {
    const { id } = req.params;

    const old = await Model.getOneModel(id);

    if (old?.url_image) await deleteFile(old.url_image); 
    await Model.deleteModel(id);

    return res.redirect("/products");
  } catch (err) {
    console.error("Lỗi khi xóa:", err);
    res.send("Error");
  }
};

module.exports = Controller;
