import axios from 'axios';

axios.defaults.baseURL = 'https://api.unsplash.com/search/photos';

const access_key = 'KywjhUK2pcr_eQscgGBbyzeaJgfM_YSIzzPCHMmp8_4ffffff';

// <https://api.unsplash.com/search/photos?page=1&query=office>

const getSearchParams = (page, query, per_page = 20) => {
	return {
		client_id: access_key,
		page,
		query,
		per_page,
	};
};

const API = {
	async getPhotoBySearch(page, query) {
		const response = await axios.get('', { params: getSearchParams(page, query) });
		return response.data;
	},
};

export default API;
