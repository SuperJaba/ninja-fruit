using TMPro;
using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.UI
{
    /// <summary>
    /// Manages the Settings overlay, audio mute toggle, high score reset, and Back-to-Main-Menu action.
    /// </summary>
    public class SettingsController : MonoBehaviour
    {
        [SerializeField] private GameObject settingsRoot;
        [SerializeField] private GameObject backToMenuButton;
        [SerializeField] private TMP_Text soundStatusLabel;

        private void OnEnable()
        {
            RefreshSoundLabel();
        }

        public void OpenSettings()
        {
            AudioManager.Instance?.PlayUiClick();
            if (settingsRoot != null) settingsRoot.SetActive(true);
            if (backToMenuButton != null && GameManager.Instance != null)
            {
                backToMenuButton.SetActive(GameManager.Instance.State == GameState.Playing || GameManager.Instance.State == GameState.Paused);
            }
            RefreshSoundLabel();
        }

        public void CloseSettings()
        {
            AudioManager.Instance?.PlayUiBack();
            if (settingsRoot != null) settingsRoot.SetActive(false);
        }

        public void ToggleSound()
        {
            AudioManager.Instance?.ToggleMute();
            AudioManager.Instance?.PlayUiClick();
            RefreshSoundLabel();
        }

        public void ResetActiveProfileHighScore()
        {
            AudioManager.Instance?.PlayUiClick();
            var km = KitchenAndProfileManager.Instance;
            if (km != null)
            {
                PlayerPrefs.DeleteKey($"ninjaFruitHighScore_{km.ActiveAvatar}");
                PlayerPrefs.Save();
            }
        }

        public void ReturnToMainMenu()
        {
            AudioManager.Instance?.PlayUiBack();
            if (settingsRoot != null) settingsRoot.SetActive(false);
            GameManager.Instance?.ReturnToMainMenu();
        }

        private void RefreshSoundLabel()
        {
            if (soundStatusLabel == null || AudioManager.Instance == null) return;
            soundStatusLabel.text = AudioManager.Instance.IsMuted ? "Wyciszony" : "Włączony";
        }
    }
}
