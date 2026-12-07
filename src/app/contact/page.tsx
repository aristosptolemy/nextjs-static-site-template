'use client'
import styles from './page.module.css'
import Link from 'next/link'




export default function Contact() {
  
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    
    const name = formData.get('name')
    const email = formData.get('Email')
    const contact = formData.get('contact')
    const agreed = formData.has("agree");// 同意かどうか

    console.log({ name, email, contact })
  }

  return (
    <article className={styles.main}>
      <section className={styles.top}>
        <h1>問い合わせ</h1>
        <p>問い合わせフォーム説明</p>
      </section>
      
      <section className={styles.formArea}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputArea}>
            <h3>お名前:</h3>
            <input
              className={styles.input}
              name='name'
              id='name'
              placeholder='例）山田 太郎'
            />
          </div>

          <div className={styles.inputArea}>
            <h3>メールアドレス:</h3>
            <input
              className={styles.input}
              name='Email'
              id='Email'
              placeholder='例）email@gmail.com'
            />
          </div>

          <div className={styles.inputArea}>
            <h3>問い合わせ内容:</h3>
            <textarea
              className={styles.input}
              name='contact'
              id='contact'
              placeholder='お問い合わせ内容を入力してください'
              rows={6}
            />
          </div>

          <div className={styles.privacy}>
            <input type='checkbox' name='agree'/>
            <div className={styles.privacyArea}>
              <Link
                href='/privacy'
                className={styles.link}
              >
                プライバシーポリシー
              </Link>
              <p>に同意する</p>
            </div>
          </div>


          <button
            className={styles.submitButton}
            type='submit'
          >
            送信
          </button>
        </form>
      </section>

    </article>
  )
}














