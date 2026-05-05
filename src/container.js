const PgUserRepository = require('./infrastructure/repositories/PgUserRepository');
const PgProductRepository = require('./infrastructure/repositories/PgProductRepository');
const PgCartRepository = require('./infrastructure/repositories/PgCartRepository');

const ListUsers = require('./application/use-cases/user/ListUsers');
const GetUser = require('./application/use-cases/user/GetUser');
const CreateUser = require('./application/use-cases/user/CreateUser');

const CreateProduct = require('./application/use-cases/product/CreateProduct');
const ListUserProducts = require('./application/use-cases/product/ListUserProducts');

const AddToCart = require('./application/use-cases/cart/AddToCart');
const GetCart = require('./application/use-cases/cart/GetCart');
const GetCartItem = require('./application/use-cases/cart/GetCartItem');
const UpdateCartItem = require('./application/use-cases/cart/UpdateCartItem');
const RemoveFromCart = require('./application/use-cases/cart/RemoveFromCart');

const UserController = require('./interfaces/http/controllers/UserController');
const ProductController = require('./interfaces/http/controllers/ProductController');
const CartController = require('./interfaces/http/controllers/CartController');

function buildContainer() {
  const userRepository = new PgUserRepository();
  const productRepository = new PgProductRepository();
  const cartRepository = new PgCartRepository();

  const userController = new UserController({
    listUsers: new ListUsers({ userRepository }),
    getUser: new GetUser({ userRepository }),
    createUser: new CreateUser({ userRepository }),
  });

  const productController = new ProductController({
    createProduct: new CreateProduct({ productRepository, userRepository }),
    listUserProducts: new ListUserProducts({ productRepository }),
  });

  const cartController = new CartController({
    addToCart: new AddToCart({ cartRepository, productRepository, userRepository }),
    getCart: new GetCart({ cartRepository }),
    getCartItem: new GetCartItem({ cartRepository }),
    updateCartItem: new UpdateCartItem({ cartRepository }),
    removeFromCart: new RemoveFromCart({ cartRepository }),
  });

  return { userController, productController, cartController };
}

module.exports = { buildContainer };
