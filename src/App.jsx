import { useEffect, useState } from 'react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { ImageGallery } from './components/ImageGallery/ImageGallery';
import 'modern-normalize/modern-normalize.css';

import API from './api_image';

function App() {
	const [collection, setCollection] = useState([]);
	const [searchField, setSearchField] = useState('');
	const [page, setPage] = useState(1);

	const handleSubmitSearch = e => {
		e.preventDefault();
		const valueField = e.target.elements['search'].value.trim();
		setSearchField(valueField);
	};

	useEffect(() => {
		if (!searchField) return;
		const fetch = async () => {
			try {
				const { results } = await API.getPhotoBySearch(page, searchField);
				setCollection(results);
			} catch (error) {
				console.log('🚀 ~ error:', error);
			}
		};

		fetch();
	}, [page, searchField]);

	return (
		<>
			<SearchBar submitFn={handleSubmitSearch} />
			{collection.length > 0 && <ImageGallery list={collection} />}
		</>
	);
}

export default App;
