import { useState } from 'react';

const Counter = () => {
	const [count, setCount] = useState(0);

	const handleClick = () => {
		setCount(prev => prev + 1);
	};

	return (
		<>
			<p>Number of clicks: {count}</p>
			<button onClick={handleClick}>Click me</button>
		</>
	);
};

export default Counter;
