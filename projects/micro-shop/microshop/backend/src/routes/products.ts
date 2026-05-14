import { Router, Request, Response, NextFunction } from 'express';

export const productRoutes = Router();

export default productRoutes;
// Handler local (sin depender de middleware externo)
const asyncHandler = (fn: Function) => (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
}

let products: Product[] = [
  { id: '1', name: 'Producto 1', description: 'Desc 1', price: 10, category: 'test', stock: 5 },
  { id: '2', name: 'Producto 2', description: 'Desc 2', price: 20, category: 'test', stock: 10 }
];

// GET /api/products
productRoutes.get('/', asyncHandler(async (req: Request, res: Response) => {
  const { category, search } = req.query;
  
  let result = products;
  
  if (category) {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    const term = (search as string).toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.description.toLowerCase().includes(term)
    );
  }
  
  res.status(200).json({
    success: true,
     result,
    timestamp: new Date().toISOString()
  });
}));

// GET /api/products/:id
productRoutes.get('/:id', asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const product = products.find(p => p.id === id);
  
  if (!product) {
    res.status(404).json({
      success: false,
      message: 'Product not found',
      timestamp: new Date().toISOString()
    });
    return;
  }
  
  res.status(200).json({
    success: true,
    data: product,
    timestamp: new Date().toISOString()
  });
}));

// POST /api/products
productRoutes.post('/', asyncHandler(async (req: Request, res: Response) => {
  const newProduct: Product = {
    id: String(products.length + 1),
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    stock: req.body.stock
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    message: 'Product created',
     newProduct,
    timestamp: new Date().toISOString()
  });
}));

// PUT /api/products/:id
productRoutes.put('/:id', asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    res.status(404).json({
      success: false,
      message: 'Product not found',
      timestamp: new Date().toISOString()
    });
    return;
  }
  
  products[index] = { ...products[index], ...req.body, id };
  
  res.status(200).json({
    success: true,
    message: 'Product updated',
    products: [index],
    timestamp: new Date().toISOString()
  });
}));

// DELETE /api/products/:id
productRoutes.delete('/:id', asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  products = products.filter(p => p.id !== id);
  
  res.status(200).json({
    success: true,
    message: 'Product deleted',
    timestamp: new Date().toISOString()
  });
}));