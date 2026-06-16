import styles from './Rodape.module.css';
// import {ReactComponent as MarcaRegistro} from '../../assets/marca_registrada.svg';

const Rodape = () => {
    return(
        <footer className={styles.rodape}>
            {/* <MarcaRegistrada /> */}
            Desenvolvido pelos alunos do 3º ano do curso DEV do SESI/SENAI
        </footer>
    )
}

export default Rodape