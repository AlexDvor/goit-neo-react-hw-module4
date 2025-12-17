import { ImageCard } from '../ImageCard/ImageCard';
import s from './ImageGallery.module.css';

export const ImageGallery = ({ list }) => {
	return (
		<div className='container'>
			<ul className={s.grid}>
				{list.map(item => (
					<ImageCard item={item} key={item.id} />
				))}
			</ul>
		</div>
	);
};
