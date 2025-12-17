import s from './ImageCard.module.css';

export const ImageCard = ({ item }) => {
	const { urls } = item;
	return (
		<li className={s.card}>
			<img src={urls.small} alt='' />
		</li>
	);
};
