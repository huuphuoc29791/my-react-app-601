import { useState } from 'react';

const StudentManagement = () => {
	const [students, setStudents] = useState([]);
	const [formData, setFormData] = useState({});

	const handleChange = e => {
		setFormData(prev => ({
			...prev,
			[e.target.name]: e.target.value
		}));
	};

	const handleSubmit = e => {
		e.preventDefault();
		setStudents(prev => [...prev, formData]);
		setFormData({});
	};

	return (
		<>
			<h1>Student Management</h1>

			<form className='col-md-3 mb-2' onSubmit={handleSubmit}>
				<div className='form-group mb-2'>
					<label>Student name:</label>
					<input
						type='text'
						name='name'
						value={formData.name || ''}
						className='form-control'
						onChange={handleChange}
					/>
				</div>
				<div className='form-group mb-2'>
					<label>Age:</label>
					<input
						type='text'
						name='age'
						value={formData.age || ''}
						className='form-control'
						onChange={handleChange}
					/>
				</div>
				<button className='btn btn-primary'>Add</button>
			</form>

			<table className='table table-light'>
				<thead className='table-dark'>
					<tr>
						<th>Name</th>
						<th>Age</th>
					</tr>
				</thead>
				<tbody>
					{students.length == 0 ? (
						<tr>
							<td colSpan={2}>No students in list</td>
						</tr>
					) : (
						students.map(s => (
							<tr key={s.name}>
								<td>{s.name}</td>
								<td>{s.age}</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</>
	);
};

export default StudentManagement;
