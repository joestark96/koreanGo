import React, { useState } from 'react';
import { Download, Trash2, Heart, RefreshCw, ExternalLink } from 'lucide-react';
import { UserProfile } from '../types';
import { exportBackupJson } from '../services/backupService';
import pkg from '../../package.json';

interface ProfilePageProps {
  profile: UserProfile;
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onRefillHearts: () => void;
  onResetProgress: () => void;
}

interface VersionCheckState {
  loading: boolean;
  latestVersion?: string;
  downloadUrl?: string;
  releaseUrl?: string;
  error?: string;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  onUpdateProfile,
  onRefillHearts,
  onResetProgress
}) => {
  const [versionInfo, setVersionInfo] = useState<VersionCheckState>({ loading: false });
  const currentVersion = pkg.version;

  const handleCheckGitHubVersion = async () => {
    setVersionInfo({ loading: true });
    try {
      let latestVersion = currentVersion;
      let downloadUrl = `https://github.com/joestark96/koreanGo/raw/main/releases/koreango-v${currentVersion}.apk`;
      let releaseUrl = 'https://github.com/joestark96/koreanGo/releases';

      const relRes = await fetch('https://api.github.com/repos/joestark96/koreanGo/releases/latest');
      if (relRes.ok) {
        const rel = await relRes.json();
        latestVersion = (rel.tag_name || currentVersion).replace(/^v/, '');
        releaseUrl = rel.html_url || releaseUrl;
        const apkAsset = (rel.assets || []).find((a: { name?: string }) =>
          a.name?.endsWith('.apk')
        );
        if (apkAsset?.browser_download_url) {
          downloadUrl = apkAsset.browser_download_url;
        }
      } else {
        const pkgRes = await fetch(
          'https://raw.githubusercontent.com/joestark96/koreanGo/main/package.json'
        );
        if (pkgRes.ok) {
          const remotePkg = await pkgRes.json();
          latestVersion = remotePkg.version || currentVersion;
          downloadUrl = `https://github.com/joestark96/koreanGo/raw/main/releases/koreango-v${latestVersion}.apk`;
        }
      }

      setVersionInfo({ loading: false, latestVersion, downloadUrl, releaseUrl });
    } catch {
      setVersionInfo({
        loading: false,
        error: 'No se pudo consultar GitHub en este momento.'
      });
    }
  };

  const handleDownloadBackup = async () => {
    const json = await exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `koreango-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-6 flex items-center gap-4">
        <img src="./tiger.svg" alt="Avatar" className="w-16 h-16" />
        <div className="flex-1">
          <h1 className="text-xl font-black text-gray-800 dark:text-white">{profile.username}</h1>
          <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
            {profile.xp} XP · {profile.streakDays} días de racha · {profile.gems} gemas
          </p>
          <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400 mt-0.5">
            koreanGo! v{currentVersion}
          </p>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-5 space-y-4">
        <h2 className="font-black text-gray-800 dark:text-white">Preferencias</h2>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-bold text-sm text-gray-700 dark:text-gray-200">
            Mostrar romanización (Romaja)
          </span>
          <input
            type="checkbox"
            checked={profile.showRomanization}
            onChange={(e) => onUpdateProfile({ showRomanization: e.target.checked })}
            className="w-5 h-5 accent-duo-green"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-bold text-sm text-gray-700 dark:text-gray-200">
            Efectos de sonido y voz (ko-KR)
          </span>
          <input
            type="checkbox"
            checked={profile.soundEnabled}
            onChange={(e) => onUpdateProfile({ soundEnabled: e.target.checked })}
            className="w-5 h-5 accent-duo-green"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-bold text-sm text-gray-700 dark:text-gray-200">
            Modo oscuro
          </span>
          <input
            type="checkbox"
            checked={profile.darkMode}
            onChange={(e) => onUpdateProfile({ darkMode: e.target.checked })}
            className="w-5 h-5 accent-duo-green"
          />
        </label>
      </div>

      {/* GitHub Version Check & Download */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-5 space-y-3">
        <h2 className="font-black text-gray-800 dark:text-white">Actualizaciones (GitHub)</h2>
        <button
          disabled={versionInfo.loading}
          onClick={handleCheckGitHubVersion}
          className="w-full py-3 rounded-2xl bg-duo-blue border-b-4 border-duo-blue-dark text-white font-black flex items-center justify-center gap-2 active:border-b-0 active:translate-y-1 transition-all"
        >
          <RefreshCw className={`w-5 h-5 ${versionInfo.loading ? 'animate-spin' : ''}`} />
          {versionInfo.loading ? 'Verificando...' : 'Verificar versión actual en GitHub'}
        </button>

        {versionInfo.latestVersion && (
          <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/60 text-sm font-bold space-y-2">
            <p className="text-gray-800 dark:text-gray-100">
              Instalada: <strong>v{currentVersion}</strong> · GitHub:{' '}
              <strong className="text-duo-green">v{versionInfo.latestVersion}</strong>
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={versionInfo.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-duo-green text-white text-xs font-black"
              >
                <Download className="w-4 h-4" /> Descargar APK v{versionInfo.latestVersion}
              </a>
              <a
                href={versionInfo.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white text-xs font-black"
              >
                <ExternalLink className="w-4 h-4" /> Ver Releases
              </a>
            </div>
          </div>
        )}

        {versionInfo.error && (
          <p className="text-xs font-bold text-rose-500">{versionInfo.error}</p>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {profile.hearts < profile.maxHearts && (
          <button
            onClick={onRefillHearts}
            className="w-full py-3.5 rounded-2xl bg-rose-500 border-b-4 border-rose-700 text-white font-black flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5 fill-white" /> Recargar vidas (20 gemas)
          </button>
        )}

        <button
          onClick={handleDownloadBackup}
          className="w-full py-3.5 rounded-2xl bg-sky-500 border-b-4 border-sky-700 text-white font-black flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" /> Exportar respaldo JSON
        </button>

        <button
          onClick={onResetProgress}
          className="w-full py-3.5 rounded-2xl bg-white dark:bg-gray-800 border-2 border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 font-black flex items-center justify-center gap-2"
        >
          <Trash2 className="w-5 h-5" /> Reiniciar progreso
        </button>
      </div>
    </div>
  );
};
