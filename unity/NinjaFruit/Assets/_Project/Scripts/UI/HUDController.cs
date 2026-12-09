using TMPro;
using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.UI
{
    /// <summary>
    /// Synchronizes the in-game HUD (score, lives, shields, slow-mo, level, and 1v1 timer) with GameManager.
    /// </summary>
    public class HUDController : MonoBehaviour
    {
        [Header("Texts")]
        [SerializeField] private TMP_Text scoreText;
        [SerializeField] private TMP_Text highScoreText;
        [SerializeField] private TMP_Text levelText;
        [SerializeField] private TMP_Text livesText;
        [SerializeField] private TMP_Text versusTimerText;

        [Header("Badges & Overlays")]
        [SerializeField] private GameObject shieldBadge;
        [SerializeField] private GameObject slowMoBadge;
        [SerializeField] private GameObject slowMoVignette;
        [SerializeField] private GameObject hudRoot;

        private void OnEnable()
        {
            var gm = GameManager.Instance;
            if (gm != null)
            {
                gm.OnStatsChanged += Refresh;
                gm.OnStateChanged += Refresh;
            }
            Refresh();
        }

        private void OnDisable()
        {
            var gm = GameManager.Instance;
            if (gm != null)
            {
                gm.OnStatsChanged -= Refresh;
                gm.OnStateChanged -= Refresh;
            }
        }

        private void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || gm.State != GameState.Playing) return;

            if (gm.Players == PlayersMode.Versus && versusTimerText != null)
            {
                versusTimerText.text = $"{Mathf.CeilToInt(gm.VersusTimer)}s";
            }
            if (slowMoBadge != null) slowMoBadge.SetActive(gm.SlowMoTimer > 0f);
            if (slowMoVignette != null) slowMoVignette.SetActive(gm.SlowMoTimer > 0f);
        }

        public void Refresh()
        {
            var gm = GameManager.Instance;
            if (gm == null) return;

            if (hudRoot != null)
            {
                hudRoot.SetActive(gm.State == GameState.Playing || gm.State == GameState.Paused);
            }

            if (scoreText != null)
            {
                scoreText.text = gm.Players == PlayersMode.Versus
                    ? $"P1: {gm.P1Score}  |  P2: {gm.P2Score}"
                    : gm.Score.ToString();
            }

            if (highScoreText != null && KitchenAndProfileManager.Instance != null)
            {
                highScoreText.text = $"Rekord: {KitchenAndProfileManager.Instance.GetHighScore()}";
            }

            if (levelText != null) levelText.text = $"Poziom {gm.Level}";

            if (livesText != null)
            {
                livesText.text = gm.Mode == GameMode.Normal
                    ? new string('♥', Mathf.Max(0, gm.Lives))
                    : (gm.Mode == GameMode.Kid ? "Maluch" : "Edukacja");
            }

            if (versusTimerText != null)
            {
                versusTimerText.gameObject.SetActive(gm.Players == PlayersMode.Versus);
            }

            if (shieldBadge != null) shieldBadge.SetActive(gm.Shields > 0);
            if (slowMoBadge != null) slowMoBadge.SetActive(gm.SlowMoTimer > 0f);
            if (slowMoVignette != null) slowMoVignette.SetActive(gm.SlowMoTimer > 0f);
        }
    }
}
