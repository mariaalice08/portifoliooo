import styles from './PostCard.module.css';
import erro404 from '../../assets/erro_404.png';

const PostCard = ({ post }) => {
    const capaUrl = `/posts/${post.id}/capa.png`;

    return (
        <div className={styles.post}>
            <img
                className={styles.capa}
                src={capaUrl}
                alt="imagem da capa do post"
                onError={(e) => { e.currentTarget.src = erro404 }}
            />

            <h2 className={styles.titulo}>{post.titulo}</h2>

            <button className={styles.botaoLer}>Ler mais</button>
        </div>
    )
}
export default PostCard