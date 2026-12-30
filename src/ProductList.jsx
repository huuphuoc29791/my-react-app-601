import ProductCard from './ProductCard';

const ProductList = () => {
	const products = [
		{
			name: 'iPhone Duo',
			description:
				'A premium smartphone featuring a powerful processor, an advanced camera system, and a stunning OLED display.',
			price: 68999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'Samsung Galaxy Ultra',
			description:
				'A flagship smartphone with exceptional performance, high-resolution photography, and long-lasting battery life.',
			price: 32999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'MacBook Pro',
			description:
				'A powerful laptop designed for professionals, featuring exceptional performance and a vibrant Retina display.',
			price: 45999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'iPad Air',
			description:
				'A lightweight and versatile tablet ideal for studying, entertainment, and creative work.',
			price: 16999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'Apple Watch Ultra',
			description:
				'An advanced smartwatch with fitness tracking, GPS navigation, and a durable titanium design.',
			price: 21999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'Sony Wireless Headphones',
			description:
				'Premium wireless headphones featuring active noise cancellation, immersive sound, and excellent battery life.',
			price: 7999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'Dell XPS 13',
			description:
				'A compact and elegant laptop with a high-resolution display, powerful processor, and premium build quality.',
			price: 35999000,
			imageUrl: 'https://placehold.co/600x400'
		},
		{
			name: 'Logitech MX Master',
			description:
				'An ergonomic wireless mouse designed for productivity, offering precise tracking and customizable controls.',
			price: 2499000,
			imageUrl: 'https://placehold.co/600x400'
		}
	];

	return (
		<>
			<div className='container'>
				<div className='row'>
					{products.map(p => (
						<div className='col-md-3 mb-2'>
							<ProductCard data={p} />
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default ProductList;
