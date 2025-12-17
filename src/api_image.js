import axios from 'axios';

axios.defaults.baseURL = 'https://api.unsplash.com/photos/';

const app_id = 844843;
const access_key = 'KywjhUK2pcr_eQscgGBbyzeaJgfM_YSIzzPCHMmp8_4';
const secret_key = 'hFJlo4Va1b3vpRX9fWPKGXiA9CmDd-OOYMRWYOQBOek';

const getSearchParams = () => {
	return {
		client_id: access_key,
		//   key: this.#API_KEY,
		//   q: query,
		//   image_type: 'photo',
		//   orientation: 'horizontal',
		//   safesearch: 'true',
		//   page: this.currentPage,
		//   per_page: 15,
	};
};

const API = {
	getPhotoBySearch() {
		const res = axios.get('', { params: getSearchParams() });
		return res;
	},
};

export default API;
