import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '🎮 跨平台支持',
    description: (
      <>
        服务器同时支持 <strong>Java 版</strong>和<strong>基岩版</strong>（手机/主机/Win10），
        通过 GeyserMC 实现跨平台联机，和朋友一起游玩！
      </>
    ),
  },
  {
    title: '🛡️ 安全稳定',
    description: (
      <>
        使用 <strong>Leaves 1.21.5</strong> 服务端，配合反作弊保护插件，
        为你提供安全、稳定、流畅的游戏体验。
      </>
    ),
  },
  {
    title: '🗺️ 丰富功能',
    description: (
      <>
        内置领地保护、在线地图、皮肤系统、经济系统等丰富插件，
        让你的 Minecraft 之旅更加精彩！
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md padding-vert--lg">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
