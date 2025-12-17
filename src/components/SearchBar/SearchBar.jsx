import s from './SearchBar.module.css';
import { CiSearch } from 'react-icons/ci';

export const SearchBar = ({ submitFn }) => {
	return (
		<>
			<header className={s.headerContainer}>
				<div className='container'>
					<form className={s.form} onSubmit={e => submitFn(e)}>
						<div className={s.inputThumb}>
							<div>
								<CiSearch />
							</div>
							<input
								type='text'
								autoComplete='off'
								autoFocus
								placeholder='Search images and photos'
								id='search'
								name='search'
							/>
						</div>

						<button type='submit'>Search</button>
					</form>
				</div>
			</header>
		</>
	);
};
