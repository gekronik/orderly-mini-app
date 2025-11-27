import React, { useState } from "react";
import styles from "./ConnectWallet.module.scss";
import navigationIcon from "../../assets/img/navigation.svg";
import usdcIcon from "../../assets/img/usdc.svg";
import arrowIcon from "../../assets/img/arrow.svg";

const MOCK_ADDRESS = "0xAbC9876543210FEDCBA";

function truncateAddress(addr: string) {
    // 0xAbC…CBA
    return `${addr.slice(0, 5)}…${addr.slice(-4)}`;
}

export const ConnectWallet: React.FC = () => {
    const [connected, setConnected] = useState(false);
    const [showBalance, setShowBalance] = useState(true); // true → показываем баланс, false → адрес
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleConnect = () => {
        setConnected(true);
        setShowBalance(true);
        setIsMenuOpen(false);
    };

    const handleDisconnect = (e: React.MouseEvent) => {
        e.stopPropagation();
        setConnected(false);
        setIsMenuOpen(false);
    };

    const handleToggleMenu = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMenuOpen((prev) => !prev);
    };

    const handleSelectBalance = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!showBalance) {
            setShowBalance(true);
        }
        setIsMenuOpen(false);
    };

    const handleSelectAddress = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (showBalance) {
            setShowBalance(false);
        }
        setIsMenuOpen(false);
    };

    if (!connected) {
        return (
            <button className={styles.connectBtn} onClick={handleConnect}>
                <span className={styles.connectBtnLabel}>Connect Wallet</span>
            </button>
        );
    }

    return (
        <div className={styles.walletWrapper}>
            <div className={styles.walletBadge}>
                {/* левая часть – валюта + сумма/адрес + стрелка */}
                <div className={styles.walletLeft}>
                    <div className={styles.usdcIconWrapper}>
                        <img src={usdcIcon} alt="USDC" className={styles.usdcIcon} />
                    </div>

                    <div className={styles.walletText}>
                        {showBalance ? (
                            <span className={styles.walletAmount}>15,000.00</span>
                        ) : (
                            <span className={styles.walletAddress}>
                {truncateAddress(MOCK_ADDRESS)}
              </span>
                        )}
                    </div>

                    <button
                        type="button"
                        className={styles.walletCaretBtn}
                        onClick={handleToggleMenu}
                    >
                        <img
                            src={arrowIcon}
                            alt="Toggle wallet info"
                            className={styles.walletCaretIcon}
                        />
                    </button>
                </div>

                {/* правая часть – градиентный квадрат, клик = выход */}
                <div className={styles.walletRight} onClick={handleDisconnect}>
                    <img
                        src={navigationIcon}
                        alt="Disconnect wallet"
                        className={styles.walletRightIcon}
                    />
                </div>
            </div>

            {isMenuOpen && (
                <div className={styles.walletMenu}>
                    <button
                        type="button"
                        className={`${styles.walletMenuItem} ${
                            showBalance ? styles.walletMenuItemActive : ""
                        }`}
                        disabled={showBalance}
                        onClick={handleSelectBalance}
                    >
                        Balance
                    </button>
                    <button
                        type="button"
                        className={`${styles.walletMenuItem} ${
                            !showBalance ? styles.walletMenuItemActive : ""
                        }`}
                        disabled={!showBalance}
                        onClick={handleSelectAddress}
                    >
                        Address
                    </button>
                </div>
            )}
        </div>
    );
};
