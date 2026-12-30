import { useEffect, useState } from 'react';

interface RuntimeConfig {
  appEnv: string;
  appName: string;
  apiUrl: string;
}

function App() {
  const [config, setConfig] = useState<RuntimeConfig | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/config/runtime.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) {
          throw new Error('설정 파일 조회 실패');
        }
        return res.json();
      })
      .then(setConfig)
      .catch(() => setError(true));
  }, []);

  if (error) return <p>환경 설정 조회 실패</p>;
  if (!config) return <p>Loading...</p>;

  return (
    <main>
      <h1>{config.appName}</h1>
      <p>Version: 1.1.0</p>
      <p>Environment: {config.appEnv}</p>
      <p>API URL: {config.apiUrl}</p>
    </main>
  );
}

export default App;
