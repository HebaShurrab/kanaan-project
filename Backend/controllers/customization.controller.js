const Product = require("../models/product.model");
const CategoryAttribute = require("../models/categoryAttribute.model");
const Customization = require("../models/customizations.model");
const asyncHandler = require("../utils/asyncHandler");
// const Replicate = require("replicate");

// const replicate = new Replicate({
//   auth: process.env.REPLICATE_API_TOKEN,
// });

const getCustomizationOptions = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  if (!product.isCustomizable) {
    return res.status(400).json({
      success: false,
      message: "This product does not support customization",
    });
  }

  res.json({
    success: true,
    data: {
      productId: product._id,
      isCustomizable: product.isCustomizable,
      baseImage: product.images[0],
      options: {
        ...product.attributes,
        supportsTextOverlay: product.supportsTextOverlay,
        supportsImageUpload: product.supportsImageUpload,
      },
    },
  });
});

const generateCustomization = asyncHandler(async (req, res) => {
  const { productId, attributes, description } = req.body;
  const productExists = await Product.findById(productId);

  if (!productExists) {
    return res.status(404).json({
      success: false,
      message: "Product not found",
    });
  }

  if (!productExists.isCustomizable) {
    return res.status(400).json({
      success: false,
      message: "This product does not support customization",
    });
  }

  const categoryAttribute = await CategoryAttribute.findOne({
    categoryId: productExists.category,
  });

  if (!categoryAttribute) {
    return res.status(404).json({
      success: false,
      message: "No attributes defined for this category",
    });
  }

  const selectableAttributes = categoryAttribute.attributes
    .filter((item) => item.isSelectable)
    .map((item) => item.name.toLowerCase())
    .sort();

  const normalizedAttributes = {};

  Object.keys(attributes).forEach((key) => {
    normalizedAttributes[key.toLowerCase()] = attributes[key].toLowerCase();
  });

  const attributeKeys = Object.keys(normalizedAttributes).sort();

  const isValid = selectableAttributes.every((key) =>
    attributeKeys.includes(key),
  );

  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: "Provided attributes are invalid for this category",
    });
  }

  for (let key in normalizedAttributes) {
    const availableValues = productExists.attributes[key];

    if (!availableValues) {
      return res.status(400).json({
        success: false,
        message: `Invalid attribute: ${key}`,
      });
    }
  }

  // const attributesText = Object.entries(attributes)
  //   .map(([key, value]) => `${key}: ${value}`)
  //   .join(", ");

  //   const prompt = `
  //   ${productExists.name},
  //   ${attributesText},
  //   ${description},
  //   studio fashion photography
  // `;

  // const output = await replicate.run("black-forest-labs/flux-dev", {
  //   input: {
  //     prompt,
  //   },
  // });

  // const imageUrl = output[0].url().href;

  const customization = await Customization.create({
    userId: req.user.id,
    productId,
    attributes,
    description,
    previewImageUrl: "imageUrl",
    expiresAt: Date.now() + 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    success: true,
    data: customization,
  });
});

const regenerateCustomization = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { attributes, description } = req.body;

  const customization = await Customization.findById(id).populate("productId");

  if (!customization) {
    return res.status(404).json({ success: false, message: "Not found" });
  }

  if (attributes) {
    const product = customization.productId;

    for (const [key, value] of Object.entries(attributes)) {
      const availableValues = product.attributes[key];

      if (!availableValues) {
        return res.status(400).json({
          success: false,
          message: `Invalid attribute: ${key}`,
        });
      }

      customization.attributes[key] = value;
    }
  }
  if (description) customization.description = description;

  // const prompt = `
  //   ${customization.productId.name},
  //   color: ${customization.color},
  //   ${customization.description},
  //   studio fashion photography
  // `;

  // const output = await replicate.run("black-forest-labs/flux-dev", {
  //   input: { prompt },
  // });

  // const imageUrl = output[0].url();

  // customization.previewImageUrl = imageUrl;
  customization.markModified("attributes");
  await customization.save();

  res.json({
    success: true,
    data: { previewImageUrl: "imageUrl" },
  });
});

module.exports = {
  getCustomizationOptions,
  generateCustomization,
  regenerateCustomization,
};
