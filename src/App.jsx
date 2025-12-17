import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { ImageGallery } from './components/ImageGallery/ImageGallery';
import 'modern-normalize/modern-normalize.css';

import API from './api_image';

function App() {
	const [collection, setCollection] = useState(() => []);
	const [searchField, setSearchField] = useState('');

	const handleChangeField = e => {
		const input = e.target.value.trim();
		setSearchField(input);
		console.log(searchField);
	};

	useEffect(() => {
		const fetch = async () => {
			try {
				const images = localStorage.getItem('items');
				const parseList = JSON.parse(images);
				setCollection(parseList);
				console.log('🚀 ~ parseList:', parseList);
			} catch (error) {
				console.log('🚀 ~ error:', error);
			}
		};

		fetch();
	}, []);

	return (
		<>
			<SearchBar value={searchField} onChange={handleChangeField} />
			{collection.length && <ImageGallery list={collection} />}
		</>
	);
}

export default App;
