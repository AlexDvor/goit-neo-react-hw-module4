import axios from 'axios';

axios.defaults.baseURL = 'https://api.unsplash.com/search/photos';

const app_id = 844843;
const access_key = 'KywjhUK2pcr_eQscgGBbyzeaJgfM_YSIzzPCHMmp8_4';
const secret_key = 'hFJlo4Va1b3vpRX9fWPKGXiA9CmDd-OOYMRWYOQBOek';

// <https://api.unsplash.com/search/photos?page=1&query=office>

const getSearchParams = (page, query) => {
	return {
		client_id: access_key,
		page,
		query,
	};
};

const API = {
	async getPhotoBySearch(page, query) {
		const response = await axios.get('', { params: getSearchParams(page, query) });
		return response.data;
	},
};

export default API;
