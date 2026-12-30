import { createRoot } from 'react-dom/client';
import ProductCard from './ProductCard';
import ProductList from './ProductList';

createRoot(document.getElementById('root')).render(
	<>
		<ProductList />
	</>
);
