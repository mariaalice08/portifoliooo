import PostModelo from "../../components/PostModelo/PostModelo";
import fotoCapa from '../../assets/sobre_mim_capa.png';
import minhaFoto from '../../assets/foto.jpg';
import styles from './SobreMim.module.css';

const SobreMim = () => {
  return(
    <PostModelo
      fotoCapa={fotoCapa}
      titulo="Sobre Mim"
    >
      <img className={styles.fotoSobreMim} src={minhaFoto} alt="Foto de perfil" />

      <p>
        Olá! Sou desenvolvedor(a) front-end apaixonado(a) por criar interfaces limpas, acessíveis e responsivas. Tenho experiência com React e ferramentas modernas como Vite. Adoro aprender novas tecnologias e construir projetos que resolvam problemas reais.
      </p>
      <p>
        Além de codificar, gosto de compartilhar conhecimento e colaborar com a comunidade de desenvolvimento. Estou sempre em busca de novos desafios e oportunidades para crescer como profissional.
      </p>
      <p>
        Se você quiser saber mais sobre mim ou discutir um projeto, sinta-se à vontade para entrar em contato!
      </p>
      <p>
        Obrigado por visitar meu portfólio!
      </p>

    </PostModelo>
  )
}

export default SobreMim;