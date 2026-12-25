// ReactNode — тип для всего, что React может отрендерить (теги, текст, компоненты)
import type { ReactNode } from "react";
import { Link } from "react-router";
import { useAuth } from "../../../entities/user/model/useAuth";
import { CartIcon } from "../../../shared/ui/icons/CartIcon";
import { UserIcon } from "../../../shared/ui/icons/UserIcon";
import styles from "./Header.module.css";

// Пропсы компонента: variant (стиль шапки) и children (вложенный контент)
// Знак "?" означает, что пропс необязательный
interface HeaderProps {
  variant?: "default" | "hero";
  children?: ReactNode;
}

export function Header({
  variant = "default", // По умолчанию — обычная шапка
  children,
}: HeaderProps) {
  // Достаём текущего пользователя (если он не авторизован — будет null/undefined)
  const { user } = useAuth();

  return (
    /* data-variant — дата-атрибут, чтобы в CSS менять стиль шапки:
       .header[data-variant="hero"] { ... } */
    // В обычном CSS все классы общие для всего сайта: 
    // если в шапке и в подвале есть .title, один может перебить другой.
    // CSS Modules (.module.css) при сборке делают каждому 
    // классу уникальный «хвост» (Header_title__a8f3d), а объект 
    // styles просто хранит эти новые имена, чтобы мы не писали их вручную.
    <header className={styles.header} data-variant={variant}>
      {/* Верхняя полоса шапки (навигация, логотип, иконки) */}
      <div className={styles.bar}>
        <nav className={styles.nav}>
          <Link to="/catalog" className={styles.link}>
            Каталог
          </Link>
          <Link to="/about" className={styles.link}>
            Про нас
          </Link>
          <Link to="/contacts" className={styles.link}>
            Контакти
          </Link>
        </nav>

        <Link to="/" className={styles.logo}>
          Magazin
        </Link>

        {/* Правый блок с кнопками действий */}
        <div className={styles.actions}>
          {/* type="button" — чтобы кнопка не пыталась отправить форму */}
          {/* aria-label — подпись для скринридеров, т.к. внутри только иконка */}
          <button
            type="button"
            className={styles.icon}
            aria-label="Кошик"
          >
            <CartIcon />
          </button>

          {/* Если user есть — ведём в /profile, иначе — на /login */}
          <Link
            to={user ? "/profile" : "/login"}
            className={styles.icon}
            aria-label="Профіль"
          >
            <UserIcon />
          </Link>
        </div>
      </div>

      {/* Сюда вставится всё, что передадут между <Header>...</Header> */}
      {children}
    </header>
  );
}