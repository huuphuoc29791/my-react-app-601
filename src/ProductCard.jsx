import Button from './Button';

const ProductCard = ({ data }) => {
	const { name, description, price, imageUrl } = data;

	return (
		<>
			<div className='card h-100'>
				<img className='card-img-top' src={imageUrl} alt='Card image' />
				<div className='card-body'>
					<h4 className='card-title'>{name}</h4>
					<p className='card-text'>{description}</p>
				</div>
				<div className='card-footer'>
					<Button
						variant='success'
						onClick={() =>
							alert(`Price: ${price.toLocaleString()}`)
						}
					>
						{price.toLocaleString()}
					</Button>
				</div>
			</div>
		</>
	);
};

export default ProductCard;
