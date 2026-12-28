import type { ReactNode } from 'react';
import styles from './PageTitle.module.css';

/** The red band at the top of the pages that are mostly text. */
export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return <div className={styles.band}><div className="inner"><h1>{title}</h1><p>{children}</p></div></div>;
}
