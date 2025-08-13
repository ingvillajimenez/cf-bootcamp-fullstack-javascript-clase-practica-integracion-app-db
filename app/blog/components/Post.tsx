import Link from "next/link";
import dayjs from "dayjs";

import styles from "./Post.module.css";

type PostProps = {
  id: number;
  title: string;
  description: string;
  published_date: string;
  image: string;
  category: {
    name: string;
  };
  author: {
    first_name: string;
    last_name: string;
  };
};

export default function Post({
  id,
  title,
  description,
  published_date: publishedDate,
  image,
  category,
  author,
}: PostProps) {
  return (
    <div className={styles.container}>
      <div className={styles.leftContainer}>
        <img src={image} alt={title} className={styles.image} />
      </div>
      <div className={styles.rightContainer}>
        <Link href={`/blog/${id}`}>
          <h4 className={styles.title}>{title}</h4>
        </Link>
        <div className={styles.tagsContainer}>
          <span className={styles.tagLabel}>
            Fecha:
            <span className={styles.tagValue}>
              {dayjs(publishedDate).format("DD/M/YYYY")},
            </span>
          </span>
          <span className={styles.tagLabel}>
            Autor:
            <span className={styles.tagValue}>
              {`${author.first_name} ${author.last_name}`},
            </span>
          </span>
          <span className={styles.tagLabel}>
            Categoria:
            <span className={styles.tagValue}>{category.name}</span>
          </span>
        </div>
        <p>{description}</p>
      </div>
    </div>
  );
}
