import styles from './Banner.module.css';
import minhaFoto from '../../assets/foto.jpg';
import erro404 from '../../assets/erro_404.png';

const Banner = () => {
    return (
        <div className={styles.banner}>
           <div >
                <h1 className={styles.titulo}>Olá, Mundo</h1>
                <p className={styles.paragrafo}>Meu nome é Maria Alice, desenvolvedora front-end apaixonada por criar experiências digitais envolventes e intuitivas. Estou sempre buscando aprimorar minhas habilidades e explorar as últimas tendências em desenvolvimento web. Meu objetivo é transformar ideias em realidade, criando interfaces elegantes e funcionais que encantem os usuários. Estou animada para compartilhar meu portfólio e mostrar como posso contribuir para projetos inovadores e desafiadores.</p>
           </div>


            <div className={styles.imagens}>
                <img className={styles.minhaFoto} src={minhaFoto} alt="Minha Foto" onError={(e) => { e.currentTarget.src = erro404 }} />
            </div>
        </div>
    )
    
}   

export default Banner;
