import styles from './Footer.module.css'

export default function Footer() {

  return (
    <footer className={styles.footer}>
      フッターエリア
      <div className={styles.bottom}>
        <small>©コピーライト</small>
      </div>
    </footer>
  )
}

