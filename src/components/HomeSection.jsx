import { useRef } from 'react';

export default function HomeSection({ mediaBg, setMediaBg }) {
  const username = localStorage.getItem('username') || 'User';
  const structuralFileTrigger = useRef(null);

  const ingestMediaAsset = (e) => {
    const targetingFile = e.target.files[0];
    if (targetingFile) {
      const standardReader = new FileReader();
      standardReader.onloadend = () => setMediaBg(standardReader.result);
      standardReader.readAsDataURL(targetingFile);
    }
  };

  return (
    <div className="home-media-frame">
      <div className="home-media-dimmer"></div>
      
      <div className="home-media-canvas">
        {mediaBg ? (
          <img src={mediaBg} alt="User Canvas Hub" />
        ) : (
          <div className="fallback-placeholder-text">[Fallback Default Matrix Context Frame]</div>
        )}
      </div>

      <div className="home-overlay-card">
        <h1 className="home-headline">
          Welcome to, <span className="home-username-highlight">{username}</span>
        </h1>
        <p className="home-subtext">
          Access organizational records, configure active background tracking nodes, and update asset fields inline.
        </p>

        <div className="media-control-pod">
          <input 
            type="file" 
            accept="image/*" 
            ref={structuralFileTrigger} 
            onChange={ingestMediaAsset} 
            style={{ display: 'none' }} 
          />
          <button className="btn-upload-trigger" onClick={() => structuralFileTrigger.current.click()}>
            Upload Dynamic Image/GIF
          </button>
          {mediaBg && (
            <button className="btn-media-reset" onClick={() => setMediaBg(null)}>
              Reset Default
            </button>
          )}
        </div>
      </div>
    </div>
  );
}