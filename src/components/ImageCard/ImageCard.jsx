import s from './ImageCard.module.css';

const ImageCard = ({ item }) => {
	const { urls } = item;
	return (
		<li className={s.card}>
			<img src={urls.small} alt='' />
		</li>
	);
};

export default ImageCard;
