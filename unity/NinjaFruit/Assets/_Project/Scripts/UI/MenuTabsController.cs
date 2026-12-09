using TMPro;
using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.UI
{
    /// <summary>
    /// Controls main-menu tabs (Play / Kitchen / Fruits), game modes, player modes, and avatar selection.
    /// </summary>
    public class MenuTabsController : MonoBehaviour
    {
        [Header("Root & Tab Panels")]
        [SerializeField] private GameObject startScreenRoot;
        [SerializeField] private GameObject playTabPanel;
        [SerializeField] private GameObject kitchenTabPanel;
        [SerializeField] private GameObject fruitsTabPanel;

        [Header("Status Labels")]
        [SerializeField] private TMP_Text highScoreLabel;
        [SerializeField] private TMP_Text modeSummaryLabel;

        private GameMode _selectedMode = GameMode.Normal;
        private PlayersMode _selectedPlayers = PlayersMode.Solo;

        private void OnEnable()
        {
            if (GameManager.Instance != null) GameManager.Instance.OnStateChanged += HandleStateChanged;
            if (KitchenAndProfileManager.Instance != null) KitchenAndProfileManager.Instance.OnUpdated += RefreshLabels;
            ShowPlayTab();
            HandleStateChanged();
            RefreshLabels();
        }

        private void OnDisable()
        {
            if (GameManager.Instance != null) GameManager.Instance.OnStateChanged -= HandleStateChanged;
            if (KitchenAndProfileManager.Instance != null) KitchenAndProfileManager.Instance.OnUpdated -= RefreshLabels;
        }

        public void ShowPlayTab() => SetActiveTab(playTabPanel);
        public void ShowKitchenTab() => SetActiveTab(kitchenTabPanel);
        public void ShowFruitsTab() => SetActiveTab(fruitsTabPanel);

        public void SelectGameMode(int modeIndex)
        {
            AudioManager.Instance?.PlayUiClick();
            _selectedMode = (GameMode)Mathf.Clamp(modeIndex, 0, 2);
            GameManager.Instance?.SetMode(_selectedMode, _selectedPlayers);
            RefreshLabels();
        }

        public void SelectPlayersMode(int playersIndex)
        {
            AudioManager.Instance?.PlayUiClick();
            _selectedPlayers = (PlayersMode)Mathf.Clamp(playersIndex, 0, 2);
            GameManager.Instance?.SetMode(_selectedMode, _selectedPlayers);
            RefreshLabels();
        }

        public void SelectAvatar(int avatarIndex)
        {
            AudioManager.Instance?.PlayUiClick();
            var avatars = KitchenAndProfileManager.Avatars;
            if (avatarIndex >= 0 && avatarIndex < avatars.Length)
            {
                KitchenAndProfileManager.Instance?.SelectAvatar(avatars[avatarIndex]);
            }
            RefreshLabels();
        }

        public void OnPlayPressed()
        {
            AudioManager.Instance?.PlayUiClick();
            GameManager.Instance?.SetMode(_selectedMode, _selectedPlayers);
            GameManager.Instance?.StartGame();
        }

        private void SetActiveTab(GameObject activePanel)
        {
            AudioManager.Instance?.PlayUiClick();
            if (playTabPanel != null) playTabPanel.SetActive(playTabPanel == activePanel);
            if (kitchenTabPanel != null) kitchenTabPanel.SetActive(kitchenTabPanel == activePanel);
            if (fruitsTabPanel != null) fruitsTabPanel.SetActive(fruitsTabPanel == activePanel);
        }

        private void HandleStateChanged()
        {
            if (startScreenRoot == null || GameManager.Instance == null) return;
            startScreenRoot.SetActive(GameManager.Instance.State == GameState.Start);
            RefreshLabels();
        }

        private void RefreshLabels()
        {
            if (highScoreLabel != null && KitchenAndProfileManager.Instance != null)
            {
                var km = KitchenAndProfileManager.Instance;
                highScoreLabel.text = $"Rekord ({km.ActiveAvatar}): {km.GetHighScore()} pkt";
            }
            if (modeSummaryLabel != null)
            {
                modeSummaryLabel.text = $"Tryb: {_selectedMode} | Gracze: {_selectedPlayers}";
            }
        }
    }
}
