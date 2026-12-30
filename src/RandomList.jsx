import { useState } from 'react';

const RandomList = () => {
	const [numbers, setNumbers] = useState([]);

	const handleClick = () => {
		let value = Math.floor(Math.random() * 900) + 100;
		setNumbers(prev => [...prev, value]);
	};

	return (
		<>
			<h1>Random List</h1>

			<button onClick={handleClick}>Add random number</button>

			<ul>
				{numbers.map(n => (
					<li>{n}</li>
				))}
			</ul>
		</>
	);
};

export default RandomList;
