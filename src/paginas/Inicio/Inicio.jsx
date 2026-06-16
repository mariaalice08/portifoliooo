import posts from './../../json/posts.json';
import PostCard from '../../components/PostsCard/PostCard.jsx';
import styles from './Inicio.module.css';

const Inicio = () => {
  return (
    <main>
      <ul className={styles.post}>
        {posts.map((post) => {
          return (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          );
        })}
      </ul>

    </main>
  )
}

export default Inicio;