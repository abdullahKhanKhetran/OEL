class ProductController {
  constructor({ createProduct, listUserProducts }) {
    this.createProduct = createProduct;
    this.listUserProducts = listUserProducts;
  }

  create = async (req, res, next) => {
    try {
      const product = await this.createProduct.execute(req.body);
      res.status(201).json(product);
    } catch (err) { next(err); }
  };

  listForUser = async (req, res, next) => {
    try {
      const products = await this.listUserProducts.execute(req.params.userId);
      res.json(products);
    } catch (err) { next(err); }
  };
}

module.exports = ProductController;
