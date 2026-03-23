const { dynamodb } = require("../utils/aws-helper");
const { v4: uuidv4 } = require("uuid");
const tableName = "Products";

const Model = {
  createModel: async (Data) => {
    const Id = uuidv4();
    const params = {
      TableName: tableName,
      Item: {
        id: Id,
        name: Data.name,
        price: Data.price,
        unit_in_stock: Data.unit_in_stock,
        url_image: Data.url_image,
      },
    };

    try {
      await dynamodb.put(params).promise();
      return { id: Id, ...Data };
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },

  getModels: async () => {
    const params = {
      TableName: tableName,
    };

    try {
      const result = await dynamodb.scan(params).promise();
      return result.Items || [];
    } catch (error) {
      console.error("Error scanning products:", error);
      throw error;
    }
  },

  getOneModel: async (Id) => {
    const params = {
      TableName: tableName,
      Key: {
        id: Id,
      },
    };

    try {
      const result = await dynamodb.get(params).promise();
      return result.Item || null;
    } catch (error) {
      console.error("Error getting product:", error);
      throw error;
    }
  },

  updateModel: async (Id, data) => {
    const params = {
      TableName: tableName,
      Key: {
        id: Id,
      },
      UpdateExpression:
        "set #n = :name, #p = :price, #u = :unit_in_stock, #ui = :url_image",
      ExpressionAttributeNames: {
        "#n": "name",
        "#p": "price",
        "#u": "unit_in_stock",
        "#ui": "url_image",
      },
      ExpressionAttributeValues: {
        ":name": data.name,
        ":price": data.price,
        ":unit_in_stock": data.unit_in_stock,
        ":url_image": data.url_image,
      },
      ReturnValues: "ALL_NEW",
    };

    try {
      const result = await dynamodb.update(params).promise();
      return result.Attributes;
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },

  deleteModel: async (Id) => {
    const params = {
      TableName: tableName,
      Key: {
        id: Id,
      },
    };

    try {
      await dynamodb.delete(params).promise();
      return { id: Id };
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  },
};

module.exports = Model;
