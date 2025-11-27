import React from "react";
import styles from "./TimeframeTabs.module.scss";

export type Timeframe = "15S" | "1M" | "1H" | "1D";

const options: Timeframe[] = ["15S", "1M", "1H", "1D"];

type Props = {
    value: Timeframe;
    onChange: (tf: Timeframe) => void;
};

export const TimeframeTabs: React.FC<Props> = ({ value, onChange }) => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.tabsRow}>
                {options.map((opt) => (
                    <button
                        key={opt}
                        className={`${styles.tab} ${
                            opt === value ? styles.tabActive : ""
                        }`}
                        onClick={() => onChange(opt)}
                    >
                        {opt}
                    </button>
                ))}
            </div>

            <div className={styles.paginationDots}>
                <span className={`${styles.dot} ${styles.dotActive}`} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
            </div>
        </div>
    );
};