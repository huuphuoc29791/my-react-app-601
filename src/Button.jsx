const Button = ({
	children,
	variant = 'primary',
	size = 'md',
	disabled = false,
	onClick
}) => {
	const colors = {
		primary: '#0d6efd',
		secondary: '#6c757d',
		success: '#198754',
		danger: '#dc3545',
		warning: '#ffc107',
		info: '#0dcaf0',
		light: '#f8f9fa',
		dark: '#212529'
	};

	const sizes = {
		sm: {
			padding: '4px 8px',
			fontSize: '14px'
		},
		md: {
			padding: '6px 12px',
			fontSize: '16px'
		},
		lg: {
			padding: '8px 16px',
			fontSize: '20px'
		}
	};

	const style = {
		backgroundColor: colors[variant],
		color: ['warning', 'info', 'light'].includes(variant) ? '#000' : '#fff',
		border: `1px solid ${colors[variant]}`,
		borderRadius: '6px',
		cursor: disabled ? 'not-allowed' : 'pointer',
		opacity: disabled ? 0.65 : 1,
		lineHeight: 1.5,
		...sizes[size],
		marginRight: '5px'
	};

	return (
		<>
			<button style={style} disabled={disabled} onClick={onClick}>
				{children}
			</button>
		</>
	);
};

export default Button;
