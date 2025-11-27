import  { useState } from "react";
import styles from "./App.module.scss";
import { ConnectWallet } from "./components/ConnectWallet/ConnectWallet";
import { PriceChart } from "./components/PriceChart/PriceChart";
import {type Timeframe, TimeframeTabs} from "./components/TimeframeTabs/TimeframeTabs.tsx";
import btcIcon from '../src/assets/img/btc.svg'
import optionsIcon from '../src/assets/img/options.svg'
import likeIcon from '../src/assets/img/like.svg'
import tradeIcon from '../src/assets/img/trade.svg'
import profileIcon from '../src/assets/img/profile.svg'
import rewardsIcon from '../src/assets/img/rewards.svg'
import positionsIcon from '../src/assets/img/positions.svg'
import arrowIcon from '../src/assets/img/arrow.svg'


export default function App() {
    const [timeframe, setTimeframe] = useState<Timeframe>("1M");
    const [currentPrice, setCurrentPrice] = useState<number | null>(null);
    const [currentChange, setCurrentChange] = useState<number | null>(null);

    const formattedPrice = currentPrice ?? 0;
    const formatted = formattedPrice.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    const [intPart, fracPart] = formatted.split(".");

    const changeDisplay =
        currentChange == null
            ? ""
            : `${currentChange >= 0 ? "+" : ""}${currentChange
                .toFixed(1)
                .replace(".", ",")}%`;


    return (
        <div className={styles.app}>
            <div className={styles.screen}>
                {/* Статусбар */}
                <div className={styles.statusBar}>
                    <span className={styles.time}>9:41</span>
                    <div className={styles.statusIcons}>
                        <span className={styles.iconDot} />
                        <span className={styles.iconDot} />
                        <span className={styles.iconDot} />
                    </div>
                </div>

                {/* Верхняя часть: заголовок, мини-меню */}
                <div className={styles.topBar}>
                    <button className={styles.iconButton}>⋯</button>
                    <span className={styles.title}>Mini App</span>
                    <button className={styles.iconButton}>✕</button>
                </div>

                {/* Ряд с инструментом и Connect Wallet */}
                <div className={styles.instrumentRow}>
                    <div className={styles.pairBadge}>
        <span className={styles.pairIcon}>
            <img src={btcIcon} alt="BTC" className={styles.pairIconImg} />
        </span>

                        <div className={styles.pairInfo}>
                            <span className={styles.pairSymbol}>BTCDEGEN/USDC</span>
                            <span className={styles.pairLeverage}>100x</span>
                            <img
                                src={arrowIcon}
                                alt="Select pair"
                                className={styles.pairChevron}
                            />
                        </div>
                    </div>

                    <ConnectWallet />
                </div>

                {/* Текущая цена */}
                <div className={styles.priceRow}>
                    <div className={styles.priceMain}>
                    <span className={styles.price}>
                        <span className={styles.priceInt}>{intPart}.</span>
                        <span className={styles.priceFrac}>{fracPart}</span>
                    </span>
                        {changeDisplay && (
                            <span className={styles.priceChange}>{changeDisplay}</span>
                        )}
                    </div>
                    <div className={styles.priceActions}>
                        <button className={styles.squareButton}>
                            <img
                                src={likeIcon}
                                alt="Like"
                                className={styles.squareButtonIcon}
                            />
                        </button>
                        <button className={styles.squareButton}>
                            <img
                                src={optionsIcon}
                                alt="More options"
                                className={styles.squareButtonIcon}
                            />
                        </button>
                    </div>
                </div>

                {/* График */}
                <div className={styles.chartBlock}>
                    <PriceChart
                        timeframe={timeframe}
                        onStatsChange={(price, changePct) => {
                            setCurrentPrice(price);
                            setCurrentChange(changePct);
                        }}
                    />

                    <div className={styles.tradeHistory}>
                        <div className={styles.tradeRow}>
                            <div  className={styles.tradeRowDate}>
      <span className={`${styles.tradeName} ${styles.tradeNameLong}`}>
        Dany
      </span>
                                <span className={styles.tradeMeta}>Today at 12:32</span>
                            </div>
                            <div className={styles.tradeActionMuted}>Opened Long 10X</div>
                        </div>

                        <div className={styles.tradeRow}>
                            <div>
      <span className={`${styles.tradeName} ${styles.tradeNameShort}`}>
        Gabriel
      </span>
                                <span className={styles.tradeMeta}>Today at 12:45</span>
                            </div>
                            <div className={styles.tradeAction}>Opened Short 100X</div>
                        </div>
                    </div>
                </div>

                {/* Табы таймфрейма */}
                <TimeframeTabs value={timeframe} onChange={setTimeframe} />

                {/* Блок Position details + Long/Short */}
                <div className={styles.positionBlock}>
                    <div className={styles.positionHeader}>
                        <span className={styles.positionTitle}>Position details</span>
                        <div className={styles.positionChips}>
                            <div className={styles.chip}>Margin $10</div>
                            <div className={styles.chip}>Leverage 10x</div>
                            <button className={styles.chevronButton}>
                                <img
                                    src={arrowIcon}
                                    alt="Open details"
                                    className={styles.chevronIcon}
                                />
                            </button>
                        </div>
                    </div>

                    <div className={styles.longShortRow}>
                        <button className={`${styles.longShortBtn} ${styles.longBtn}`}>
                            Long
                        </button>
                        <button className={`${styles.longShortBtn} ${styles.shortBtn}`}>
                            Short
                        </button>
                    </div>
                </div>

                {/* Нижняя таб-бар навигация */}
                <div className={styles.bottomNav}>
                    <button className={`${styles.navItem} ${styles.navItemActive}`}>
                        <span className={styles.navIconTrade}>
                          <img
                              src={tradeIcon}
                              alt="Trade"
                              className={styles.navIconImg}
                          />
                        </span>
                        <span>Trade</span>
                    </button>
                    <button className={styles.navItem}>
                        <span className={styles.navIcon}>
                          <img
                              src={positionsIcon}
                              alt="Positions"
                              className={styles.navIconImg}
                          />
                        </span>
                        <span>Positions</span>
                    </button>
                    <button className={styles.navItem}>
                        <span className={styles.navIcon}>
                          <img
                              src={rewardsIcon}
                              alt="Rewards"
                              className={styles.navIconImg}
                          />
                        </span>
                        <span>Rewards</span>
                    </button>
                    <button className={styles.navItem}>
                        <span className={styles.navIcon}>
                          <img
                              src={profileIcon}
                              alt="Profile"
                              className={styles.navIconImg}
                          />
                        </span>
                        <span>Profile</span>
                    </button>
                </div>
            </div>
        </div>
    );
}