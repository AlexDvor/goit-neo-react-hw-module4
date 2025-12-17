import s from './SearchBar.module.css';

export const SearchBar = () => {
	return (
		<>
			<header className={s.headerContainer}>
				<div className='container'>
					<form className={s.form}>
						<input
							type='text'
							autoComplete='off'
							autoFocus
							placeholder='Search images and photos'
						/>
						<button type='submit'>Search</button>
					</form>
				</div>
			</header>
		</>
	);
};
