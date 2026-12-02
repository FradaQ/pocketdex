import { useEffect, useRef, useState } from 'react';
import { catalog, dexNumber } from '../../features/catalog';
import { readDiscoveries, saveDiscoveries } from '../../features/discoveries';
import { useCameraPreview } from '../../features/useCameraPreview';

type Phase = 'idle' | 'arming' | 'scanning' | 'result';

export default function Index() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [selected, setSelected] = useState(catalog[0].id);
  const [discoveries, setDiscoveries] = useState(readDiscoveries);
  const [isNew, setIsNew] = useState(false);
  const [storageFailed, setStorageFailed] = useState(false);
  const [showCollection, setShowCollection] = useState(false);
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
        <span className="lens" aria-hidden="true" />
        <div><h1>口袋图鉴</h1><span className="wordmark">PocketDex</span></div>
        <div className="indicators" aria-hidden="true"><i /><i /></div>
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
              <div className="reticle" aria-hidden="true"><i /><i /><i /><i /></div>
              {phase === 'scanning' && <div className="scan-line" aria-hidden="true" />}
              <div className="screen-caption" role="status">{phase === 'scanning' ? '模拟扫描中…' : cameraMessage}</div>
            </>
          )}
          {phase === 'result' && (
            <div className="entry">
              <div className="entry-art" aria-hidden="true"><div className="pixel-ball" /></div>
              <div className="entry-data">
                <p className="dex-number">No. {dexNumber(species.id)}</p>
                <h2>{species.zh}</h2><p lang="en">{species.en}</p>
                <div className="type-row">{species.types.map(type => <span key={type}>{type}</span>)}</div>
              </div>
              <p className="entry-note" role="status">{isNew ? '✓ 新发现！' : '已发现'} <span>模拟结果</span></p>
            </div>
          )}
        </div>
      </section>

      <section className="controls" aria-label="图鉴操作">
        <div className={`status-strip ${phase}`} aria-hidden="true" />
        <div className="secondary">
          <button type="button" disabled={phase !== 'arming' || camera === 'starting'} onClick={() => camera === 'active' ? stop() : void start()}>
            {camera === 'active' ? '关闭相机' : camera === 'starting' ? '开启中…' : '开启相机'}
          </button>
          <button type="button" aria-expanded={showCollection} aria-controls="discoveries" onClick={() => setShowCollection(value => !value)}>
            {showCollection ? '收起图鉴' : '发现图鉴'}
          </button>
        </div>
        <button className="primary-key" type="button" onClick={handlePrimary} disabled={phase === 'scanning'}>
          {phase === 'idle' ? '扫描' : phase === 'arming' ? '模拟扫描' : phase === 'scanning' ? '扫描中…' : '继续扫描'}
        </button>
        <div className="fixture-select">
          <label htmlFor="fixture">模拟目标</label>
          <select id="fixture" value={selected} disabled={phase === 'scanning' || phase === 'result'} onChange={event => setSelected(Number(event.target.value))}>
            {catalog.map(entry => <option key={entry.id} value={entry.id}>{entry.zh} · {dexNumber(entry.id)}</option>)}
          </select>
        </div>
        {storageFailed && <p className="storage-note" role="status">浏览器未能保存进度，本次打开期间仍可查看。</p>}
      </section>

      {showCollection && (
        <section className="collection" id="discoveries" aria-label="发现图鉴">
          <h2>发现图鉴 <span>{found}/{catalog.length}</span></h2>
          <ul>{[...catalog].sort((a, b) => a.id - b.id).map(entry => (
            <li key={entry.id} className={discoveries[entry.id] ? 'found' : 'undiscovered'}>
              <span>No. {dexNumber(entry.id)}</span><strong>{discoveries[entry.id] ? entry.zh : '未发现'}</strong>
            </li>
          ))}</ul>
        </section>
      )}
    </main>
  );
}
