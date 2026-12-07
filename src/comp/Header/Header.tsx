import styles from './Header.module.css'
import Image from 'next/image'

import Link from 'next/link'
import HeaderNav from './HeaderNav'


export default function Header() {

  return (
    <header className={styles.header}>
      <Link
        href='/'
        className={styles.logo}
      >
        Logoエリア
      </Link>

      <HeaderNav/>

    </header>
  )
}





