using UnityEngine;

namespace NinjaFruit.Core
{
    public class AudioManager : MonoBehaviour
    {
        public static AudioManager Instance { get; private set; }

        [Header("SFX Clips")]
        [SerializeField] private AudioClip[] sliceClips;
        [SerializeField] private AudioClip bombExplosionClip;
        [SerializeField] private AudioClip uiClickClip;
        [SerializeField] private AudioClip uiBackClip;
        [SerializeField] private AudioClip levelUpClip;

        private AudioSource _sfxSource;
        public bool IsMuted { get; private set; }

        private void Awake()
        {
            if (Instance != null && Instance != this)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            _sfxSource = gameObject.AddComponent<AudioSource>();
            IsMuted = PlayerPrefs.GetInt("ninjaFruitMuted", 0) == 1;
        }

        public void ToggleMute()
        {
            IsMuted = !IsMuted;
            PlayerPrefs.SetInt("ninjaFruitMuted", IsMuted ? 1 : 0);
            PlayerPrefs.Save();
        }

        public void PlaySlice()
        {
            if (IsMuted || sliceClips == null || sliceClips.Length == 0) return;
            var clip = sliceClips[Random.Range(0, sliceClips.Length)];
            _sfxSource.pitch = Random.Range(0.92f, 1.08f);
            _sfxSource.PlayOneShot(clip, 0.7f);
        }

        public void PlayBomb()
        {
            if (IsMuted || bombExplosionClip == null) return;
            _sfxSource.pitch = 1f;
            _sfxSource.PlayOneShot(bombExplosionClip, 0.85f);
        }

        public void PlayUiClick()
        {
            if (IsMuted || uiClickClip == null) return;
            _sfxSource.pitch = 1f;
            _sfxSource.PlayOneShot(uiClickClip, 0.55f);
        }

        public void PlayUiBack()
        {
            if (IsMuted || uiBackClip == null) return;
            _sfxSource.pitch = 1f;
            _sfxSource.PlayOneShot(uiBackClip, 0.55f);
        }

        public void PlayLevelUp()
        {
            if (IsMuted || levelUpClip == null) return;
            _sfxSource.pitch = 1f;
            _sfxSource.PlayOneShot(levelUpClip, 0.65f);
        }
    }
}
