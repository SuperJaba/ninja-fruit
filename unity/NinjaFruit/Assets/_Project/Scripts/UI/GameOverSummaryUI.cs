using TMPro;
using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.UI
{
    /// <summary>
    /// Displays the Game Over summary card with score/winner, high score, and Restart / Main Menu actions.
    /// </summary>
    public class GameOverSummaryUI : MonoBehaviour
    {
        [SerializeField] private GameObject gameOverRoot;
        [SerializeField] private TMP_Text titleText;
        [SerializeField] private TMP_Text scoreText;
        [SerializeField] private TMP_Text highScoreText;

        private void OnEnable()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.OnStateChanged += HandleStateChanged;
            }
            HandleStateChanged();
        }

        private void OnDisable()
        {
            if (GameManager.Instance != null)
            {
                GameManager.Instance.OnStateChanged -= HandleStateChanged;
            }
        }

        public void OnRestartPressed()
        {
            AudioManager.Instance?.PlayUiClick();
            GameManager.Instance?.StartGame();
        }

        public void OnMainMenuPressed()
        {
            AudioManager.Instance?.PlayUiBack();
            GameManager.Instance?.ReturnToMainMenu();
        }

        private void HandleStateChanged()
        {
            var gm = GameManager.Instance;
            if (gm == null || gameOverRoot == null) return;

            bool show = gm.State == GameState.GameOver;
            gameOverRoot.SetActive(show);
            if (!show) return;

            if (gm.Players == PlayersMode.Versus)
            {
                if (titleText != null)
                {
                    titleText.text = gm.P1Score > gm.P2Score
                        ? "Wygrał Gracz 1!"
                        : (gm.P2Score > gm.P1Score ? "Wygrał Gracz 2!" : "Remis!");
                }
                if (scoreText != null) scoreText.text = $"P1: {gm.P1Score} pkt  •  P2: {gm.P2Score} pkt";
            }
            else
            {
                if (titleText != null) titleText.text = "Koniec rundy!";
                if (scoreText != null) scoreText.text = $"Twój wynik: {gm.Score} pkt";
            }

            if (highScoreText != null && KitchenAndProfileManager.Instance != null)
            {
                highScoreText.text = $"Najlepszy wynik: {KitchenAndProfileManager.Instance.GetHighScore()} pkt";
            }
        }
    }
}
