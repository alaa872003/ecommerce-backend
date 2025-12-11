const Product = require("../models/product.model");
const catchAsync = require("../utilities/catch-async.util");
const Category = require("../models/category.model");
const Order = require("../models/order.model");
const SubCategory = require("../models/subCategory.model");
const AppError = require("../utilities/app-error.util");

exports.addProduct = catchAsync(async (req, res,next) => {
  const { name, desc, price, categorySlug, subcategorySlug, rating, sku, stock } =
    req.body;
  const imgURL = req.file.filename;

  const category = await Category.findOne({slug:categorySlug});
  const subcategory = await SubCategory.findOne({slug:subcategorySlug});

  if (!category) {
    return next(new AppError("Category does not exist", 400));
}

if (!subcategory) {
    return next(new AppError("Subcategory does not exist", 400));
}
  const existingProduct = await Product.findOne({ sku });
  if (existingProduct && existingProduct.isDeleted === true) {
    existingProduct.isDeleted = false;
    await existingProduct.save();
    return res
      .status(201)
      .json({ message: "Product Created", data: existingProduct });
  }
  if (existingProduct && existingProduct.isDeleted === false) {
    return res
      .status(201)
      .json({ message: "Product already found", data: existingProduct });
  }

  const product = await Product.create({
    name,
    desc,
    price,
    category: category._id,
    subCategory: subcategory._id,
    rating,
    sku,
    stock,
    imgURL,
  });
  res.status(201).json({ message: "Product Created", data: product });
});

exports.getAllProduct = catchAsync(async (req, res) => {
  const products = await Product.find({ isDeleted: false }).populate(
    "category subCategory",
    "name desc"
  );
  if (products.length === 0) {
    return res.status(404).json({ message: "no Products found" });
  }
  res.status(200).json({ message: "all Products", data: products });
});

exports.deleteProduct = catchAsync(async (req, res) => {
  const slug = req.params.slug;
  const product = await Product.findOne({ slug });
  if (!product) {
    return res.status(404).json({ message: "product not found" });
  } else if (product && product.isDeleted === false) {
    product.isDeleted = true;
    await product.save();
    return res.status(200).json({ message: "product deleted", data: product });
  }
});

exports.editProduct = catchAsync(async (req, res) => {
  const slug = req.params.slug;
  const product = await Product.findOne({ slug });
  if (!product || product.isDeleted) {
    return res.status(404).json({ message: "product not found" });
  }
  const {
    newName,
    newDesc,
    newPrice,
    newCategorySlug,
    newSubCategorySlug,
    newRating,
    newStock,
  } = req.body;
  if (newName) product.name = newName;
  if (newDesc) product.desc = newDesc;
  if (newPrice) product.price = newPrice;
  if (newCategorySlug) product.category.slug = newCategorySlug;
  if (newSubCategorySlug) product.subCategory.slug = newSubCategorySlug;
  if (newRating) product.rating = newRating;
  if (newStock) product.stock = newStock;

  if (req.file) {
    product.imgURL = req.file.filename;
  }
  await product.save();
  res.status(200).json({ message: "product updated", data: product });
});

exports.getProductBySlug = catchAsync(async (req, res) => {
  const slug = req.params.slug;
  const product = await Product.findOne({ slug });
  if (!product) {
    return res.status(400).json({ message: "no products found" });
  }
  res.status(200).json({ message: "Product :", data: product });
});

exports.getPaginatedProducts = catchAsync(async (req, res) => {
  res.status(200).json(res.paginatedResult);
});

exports.getRelatedProducts = catchAsync(async (req, res) => {
  const slug = req.params.slug;
  const products = await Product.find({ slug: { $ne: slug } });
  res
    .status(200)
    .json({ message: `Related products for ${slug}`, data: products });
});

exports.getBestsellerProducts = catchAsync(async (req, res) => {
  const products = await Order.aggregate([
    {
      $lookup: {
        from: "products",
        localField: "items.product",
        foreignField: "_id",
        as: "product",
      },
    },
    {
      $unwind: "$items",
    },
    {
      $unwind: "$product",
    },
    {
      $group: {
        _id: "$items.product",
        name: { $first: "$product.name" },
        quantitySold: { $sum: "$items.quantity" },
      },
    },
    { $sort: { quantitySold: -1 } },
    { $limit: 5 },
  ]);
  return res.status(200).json({ message: `Top Seller`, data: products });
});

exports.getRecentProduct = catchAsync(async(req,res)=>{
    const products = await Product.find().sort({createdAt:-1}).limit(5);
    console.log(products);
    return res.status(200).json({ message: `recent products`, data: products });

});

// exports.getProductOfCategory = catchAsync(async (req, res,next) => {
//   const categoryId = req.params.categoryId;
  
//   const category = await Category.findById(categoryId);

//   const products = await Product.find({ 
//     category: categoryId,
//     isDeleted: false 
//   }).populate("category subCategory", "name desc");

//   if (products.length === 0) {
//     // return res.status(404).json({ message: "No products found in this category" });
//       return next(new AppError("No products found in this category", 404));
//   }

//   res.status(200).json({ 
//     message: `Products for category: ${category.name}`, 
//     data: products 
//   });
// });

// exports.getProductOfSubCategory = catchAsync(async (req, res,next) => {
//   const subCategoryId = req.params.subCategoryId;
  
//   const subCategory = await SubCategory.findById(subCategoryId);

//   const products = await Product.find({ 
//     subCategory: subCategoryId,
//     isDeleted: false 
//   }).populate("category subCategory", "name desc");

//   if (products.length === 0) {
//       return next(new AppError("No products found in this category", 404));
//   }

//   res.status(200).json({ 
//     message: `Products for subcategory: ${subCategory.name}`, 
//     data: products 
//   });
// });