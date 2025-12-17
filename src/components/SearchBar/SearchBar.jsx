import s from './SearchBar.module.css';
import { CiSearch } from 'react-icons/ci';

export const SearchBar = ({ value, onChange }) => {
	return (
		<>
			<header className={s.headerContainer}>
				<div className='container'>
					<form className={s.form}>
						<div className={s.inputThumb}>
							<div>
								<CiSearch />
							</div>
							<input
								type='text'
								autoComplete='off'
								autoFocus
								placeholder='Search images and photos'
								value={value}
								onChange={e => onChange(e)}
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
