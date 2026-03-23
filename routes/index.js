const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const controller = require("../controllers");

// CRUD
router.get("/products", controller.get);
router.get("/products/:id", controller.getOne);
router.post("/products", upload, controller.post);
router.post("/products/update/:id", upload, controller.put);
router.post("/products/delete/:id", controller.delete);

module.exports = router;
