import { useState } from 'react';
import type { ProductReview, ProductSpec } from '../../types/product';
import type { ProductDetailsTab } from '../../types/ui';
import styles from './ProductDetails.module.scss';

interface ProductDetailsProps {
    description: string;
    specs: ProductSpec[];
    reviews: ProductReview[];
}

export function ProductDetails({
    description,
    specs,
    reviews
}: ProductDetailsProps) {
    const [activeTab, setActiveTab] = useState<ProductDetailsTab>('description');

    return (
        <section className={styles.card}>
            <div className={styles.tabs}>
                <button
                    type="button"
                    className={`${styles.tab} ${activeTab === 'description' ? styles.activeTab : ''
                        }`}
                    onClick={() => setActiveTab('description')}
                >
                    Description
                </button>

                <button
                    type="button"
                    className={`${styles.tab} ${activeTab === 'specs' ? styles.activeTab : ''
                        }`}
                    onClick={() => setActiveTab('specs')}
                >
                    Specifications
                </button>

                <button
                    type="button"
                    className={`${styles.tab} ${activeTab === 'reviews' ? styles.activeTab : ''
                        }`}
                    onClick={() => setActiveTab('reviews')}
                >
                    Reviews
                </button>
            </div>

            {activeTab === 'description' ? (
                <p className={styles.description}>{description}</p>
            ) : null}

            {activeTab === 'specs' ? (
                <table className={styles.specTable}>
                    <tbody>
                        {specs.map((spec) => (
                            <tr key={spec.key}>
                                <th>{spec.key}</th>
                                <td>{spec.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : null}

            {activeTab === 'reviews' ? (
                <div className={styles.reviewsGrid}>
                    {reviews.map((review) => (
                        <article key={review.id} className={styles.reviewCard}>
                            <h3>{review.title}</h3>
                            <p>{review.body}</p>
                            <small>
                                {review.author} · {review.rating}/5 · {review.date}
                            </small>
                        </article>
                    ))}
                </div>
            ) : null}
        </section>
    );
}