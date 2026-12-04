import { useEffect, useRef, useState } from 'react';
import { catalog, dexNumber, type SpeciesType } from '../../features/catalog';
import { readDiscoveries, saveDiscoveries } from '../../features/discoveries';
import { useCameraPreview } from '../../features/useCameraPreview';
import PixelIcon, { type PixelIconName } from '../../features/PixelIcon';

const collectionEntries = [...catalog].sort((a, b) => a.id - b.id);
const pageSize = 4;
const pageCount = Math.ceil(collectionEntries.length / pageSize);

const typeIcons = {
  电: 'zap',
  草: 'leaf',
  毒: 'poison',
  火: 'fire',
  水: 'drop',
  飞行: 'wind',
  一般: 'normal',
  妖精: 'fairy',
  超能力: 'psychic',
} satisfies Record<SpeciesType, PixelIconName>;

type Phase = 'idle' | 'arming' | 'scanning' | 'result';

export default function Index() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [selected, setSelected] = useState(catalog[0].id);
  const [discoveries, setDiscoveries] = useState(readDiscoveries);
  const [isNew, setIsNew] = useState(false);
  const [storageFailed, setStorageFailed] = useState(false);
  const [showCollection, setShowCollection] = useState(false);
  const [collectionPage, setCollectionPage] = useState(0);
  const { video, camera, start, stop } = useCameraPreview();
  const scanTimer = useRef<number | null>(null);
  const species = catalog.find(entry => entry.id === selected) ?? catalog[0];
  const found = Object.keys(discoveries).length;

  useEffect(() => {
    function cancelPending() {
      if (scanTimer.current === null) return;
      window.clearTimeout(scanTimer.current);
      scanTimer.current = null;
      setPhase('arming');
    }
    function onVisibility() {
      if (document.hidden) cancelPending();
    }
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (scanTimer.current !== null) window.clearTimeout(scanTimer.current);
    };
  }, []);

  function runMockScan() {
    if (scanTimer.current !== null) return;
    setPhase('scanning');
    scanTimer.current = window.setTimeout(() => {
      scanTimer.current = null;
      const newlyFound = !discoveries[species.id];
      setIsNew(newlyFound);
      if (newlyFound) {
        const updated = { ...discoveries, [species.id]: new Date().toISOString() };
        setDiscoveries(updated);
        setStorageFailed(!saveDiscoveries(updated));
      }
      stop();
      setPhase('result');
    }, 850);
  }

  function handlePrimary() {
    if (phase === 'idle' || phase === 'result') {
      setPhase('arming');
    } else if (phase === 'arming') {
      runMockScan();
    }
  }

  const cameraMessage = {
    off: '可开启相机取景，或直接模拟扫描。',
    starting: '正在请求相机权限…',
    active: '相机仅用于本地预览。',
    unavailable: '当前浏览器无法开启相机，仍可模拟扫描。',
    blocked: '相机未能开启，仍可模拟扫描。',
  }[camera];

  return (
    <main className="device">
      <header className="masthead">
        <svg className="lens" viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#541120" d="M5 0h6v1h2v2h2v2h1v6h-1v2h-2v2h-2v1H5v-1H3v-2H1v-2H0V5h1V3h2V1h2z" />
          <path fill="#f2e6d4" d="M5 1h6v1h2v2h1v2h1v4h-1v2h-1v2h-2v1H5v-1H3v-2H2v-2H1V6h1V4h1V2h2z" />
          <path fill="#073b67" d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2z" />
          <path fill="#148acc" d="M5 3h6v1h2v6h-1v2h-2v1H6v-1H4v-2H3V6h1V4h1z" />
          <path fill="#6edaff" d="M5 4h5v1h1v3h-1v2H5V9H4V6h1z" />
          <path fill="#e1fbff" d="M6 4h2v2H5V5h1z" />
        </svg>
        <div><h1>口袋图鉴</h1><span className="wordmark">PocketDex</span></div>
        <svg className="indicators" viewBox="0 0 26 10" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#781124" d="M0 0h10v10H0zm16 0h10v10H16z" />
          <path fill="#ffd748" d="M2 2h6v6H2z" />
          <path fill="#68af55" d="M18 2h6v6h-6z" />
        </svg>
      </header>

      <section className="bezel" aria-label="图鉴屏幕">
        <div className="display-header"><span>图鉴试用版</span><span className="count">已发现 {found}/{catalog.length}</span></div>
        <div className={`screen screen-${phase}`} aria-busy={phase === 'scanning'}>
          <video ref={video} className={camera === 'active' && (phase === 'arming' || phase === 'scanning') ? 'camera visible' : 'camera'} muted playsInline aria-hidden="true" />
          {phase === 'idle' && (
            <div className="screen-copy"><strong>按下扫描键</strong><p>模拟识别 · 不上传相机画面</p></div>
          )}
          {(phase === 'arming' || phase === 'scanning') && (
            <>
              <svg className="reticle" viewBox="0 0 48 32" preserveAspectRatio="none" aria-hidden="true" shapeRendering="crispEdges">
                <path fill="currentColor" d="M0 0h7v1H1v5H0zm41 0h7v6h-1V1h-6zM0 26h1v5h6v1H0zm47 0h1v6h-7v-1h6zM23 13h2v2h2v2h-2v2h-2v-2h-2v-2h2zM20 29h1v2h-1zm3 0h2v2h-2zm4 0h1v2h-1z" />
              </svg>
              {phase === 'scanning' && <svg className="scan-line" viewBox="0 0 48 2" preserveAspectRatio="none" aria-hidden="true" shapeRendering="crispEdges">
                <path fill="currentColor" d="M0 1h4V0h40v1h4v1H0z" />
              </svg>}
              <div className="screen-caption" role="status">{phase === 'scanning' ? '模拟扫描中…' : cameraMessage}</div>
            </>
          )}
          {phase === 'result' && (
            <div className="entry">
              <div className="entry-art" aria-hidden="true">
                {species.hasArtwork
                  ? <img src={`./static/species/${dexNumber(species.id)}.svg`} alt="" />
                  : <PixelIcon name="pixel-ball" />}
              </div>
              <div className="entry-data">
                <p className="dex-number">No. {dexNumber(species.id)}</p>
                <h2>{species.zh}</h2><p lang="en">{species.en}</p>
                <div className="type-row">{species.types.map(type => <span className="type-badge" data-type={type} key={type}><PixelIcon name={typeIcons[type]} />{type}</span>)}</div>
              </div>
              <p className="entry-note" role="status"><strong><PixelIcon name={isNew ? "discovery" : "check"} />{isNew ? '新发现！' : '已发现'}</strong> <span><PixelIcon name="info-box" />模拟结果</span></p>
            </div>
          )}
        </div>
      </section>

      <section className="controls" aria-label="图鉴操作">
        <svg className={`status-strip ${phase}`} viewBox="0 0 24 4" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#511024" d="M1 0h22v1h1v2h-1v1H1V3H0V1h1z" />
          <path fill="currentColor" d="M2 1h20v2H2z" />
        </svg>
        <div className="control-band">
          <div className="page-keys">
            <button className="control-key" type="button" aria-label="上一页" disabled={!showCollection || collectionPage === 0} onClick={() => setCollectionPage(page => page - 1)}>
              <PixelIcon name="previous-page" />
            </button>
            <button className="control-key" type="button" aria-label="下一页" disabled={!showCollection || collectionPage === pageCount - 1} onClick={() => setCollectionPage(page => page + 1)}>
              <PixelIcon name="next-page" />
            </button>
          </div>
          <button className="control-key primary-key" type="button" onClick={handlePrimary} disabled={phase === 'scanning'}>
            <PixelIcon name="scan" />
            {phase === 'idle' ? '扫描' : phase === 'arming' ? '模拟扫描' : phase === 'scanning' ? '扫描中…' : '继续扫描'}
          </button>
          <div className="secondary">
            <button className="control-key" type="button" disabled={phase !== 'arming' || camera === 'starting'} onClick={() => camera === 'active' ? stop() : void start()}>
              <PixelIcon name="camera-add" />
              {camera === 'active' ? '关闭相机' : camera === 'starting' ? '开启中…' : '开启相机'}
            </button>
            <button className="control-key" type="button" aria-expanded={showCollection} aria-controls="discoveries" onClick={() => setShowCollection(value => !value)}>
              <PixelIcon name="dex" />
              {showCollection ? '收起图鉴' : '发现图鉴'}
            </button>
          </div>
        </div>
        <div className="fixture-select">
          <label className="fixture-label" htmlFor="fixture"><PixelIcon name="sliders" />模拟目标</label>
          <div className="fixture-field">
            <select id="fixture" value={selected} disabled={phase === 'scanning' || phase === 'result'} onChange={event => setSelected(Number(event.target.value))}>
              {catalog.map(entry => <option key={entry.id} value={entry.id}>{entry.zh} · {dexNumber(entry.id)}</option>)}
            </select>
            <PixelIcon name="next-page" />
          </div>
        </div>
        {storageFailed && <p className="storage-note" role="status">浏览器未能保存进度，本次打开期间仍可查看。</p>}
      </section>

      {showCollection && (
        <section className="collection" id="discoveries" aria-label="发现图鉴">
          <h2><span className="collection-title"><PixelIcon name="dex" />发现图鉴</span><span>{found}/{catalog.length}</span></h2>
          <ul>{collectionEntries.slice(collectionPage * pageSize, (collectionPage + 1) * pageSize).map(entry => (
            <li key={entry.id} className={discoveries[entry.id] ? 'found' : 'undiscovered'}>
              <span>No. {dexNumber(entry.id)}</span><strong><PixelIcon name={discoveries[entry.id] ? "check" : "lock"} />{discoveries[entry.id] ? entry.zh : '未发现'}</strong>
            </li>
          ))}</ul>
          <p className="collection-page" role="status">第 {collectionPage + 1} / {pageCount} 页</p>
        </section>
      )}
    </main>
  );
}
