using System;
using UnityEngine;

namespace NinjaFruit.Core
{
    public enum GameState { Start, Playing, Paused, GameOver }
    public enum GameMode { Normal, Kid, Edu }
    public enum PlayersMode { Solo, Versus, Coop }

    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance { get; private set; }

        [Header("Rules")]
        [SerializeField] private int maxLives = 3;
        [SerializeField] private float comboWindow = 0.45f;
        [SerializeField] private float slowMoDuration = 3.0f;
        [SerializeField] private float slowMoScale = 0.6f;
        [SerializeField] private float versusDuration = 60f;

        public GameState State { get; private set; } = GameState.Start;
        public GameMode Mode { get; private set; } = GameMode.Normal;
        public PlayersMode Players { get; private set; } = PlayersMode.Solo;

        public int Score { get; private set; }
        public int P1Score { get; private set; }
        public int P2Score { get; private set; }
        public float VersusTimer { get; private set; }
        public int Level { get; private set; } = 1;
        public int Lives { get; private set; }
        public int Shields { get; private set; }
        public float SlowMoTimer { get; private set; }
        public float WorldTimeScale => SlowMoTimer > 0f ? slowMoScale : 1f;

        private int _comboCount;
        private float _comboTimer;
        private int _slicedInRound;

        public event Action OnStateChanged;
        public event Action OnStatsChanged;

        private void Awake()
        {
            if (Instance != null && Instance != this)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
        }

        private void Update()
        {
            if (State != GameState.Playing) return;

            if (SlowMoTimer > 0f)
            {
                SlowMoTimer = Mathf.Max(0f, SlowMoTimer - Time.unscaledDeltaTime);
            }

            if (Players == PlayersMode.Versus)
            {
                VersusTimer = Mathf.Max(0f, VersusTimer - Time.deltaTime);
                if (VersusTimer <= 0f)
                {
                    TriggerGameOver();
                    return;
                }
            }

            if (_comboTimer > 0f)
            {
                _comboTimer -= Time.unscaledDeltaTime;
                if (_comboTimer <= 0f)
                {
                    if (_comboCount >= 2)
                    {
                        AddScore((_comboCount - 1) * 50, isLeftHalf: true);
                    }
                    _comboCount = 0;
                }
            }
        }

        public void SetMode(GameMode mode, PlayersMode players)
        {
            Mode = mode;
            Players = players;
            OnStatsChanged?.Invoke();
        }

        public void StartGame()
        {
            Score = 0;
            P1Score = 0;
            P2Score = 0;
            VersusTimer = versusDuration;
            Level = 1;
            Lives = maxLives;
            Shields = 0;
            SlowMoTimer = 0f;
            _comboCount = 0;
            _comboTimer = 0f;
            _slicedInRound = 0;
            State = GameState.Playing;
            OnStatsChanged?.Invoke();
            OnStateChanged?.Invoke();
        }

        public void ReturnToMainMenu()
        {
            SlowMoTimer = 0f;
            State = GameState.Start;
            OnStateChanged?.Invoke();
        }

        public void RegisterFruitSlice(string fruitId, int points, bool isLeftHalf)
        {
            if (State != GameState.Playing) return;

            _slicedInRound++;
            _comboCount = _comboTimer > 0f ? _comboCount + 1 : 1;
            _comboTimer = comboWindow;

            if (_comboCount == 4 && SlowMoTimer <= 0f)
            {
                SlowMoTimer = slowMoDuration;
            }

            if (Players != PlayersMode.Versus && _slicedInRound % 20 == 0 && Shields < 1)
            {
                Shields = 1;
            }
            else if (_slicedInRound % 10 == 0)
            {
                AddScore(100, isLeftHalf);
            }

            KitchenAndProfileManager.Instance?.RecordFruitForRecipe(fruitId);
            AddScore(points, isLeftHalf);
        }

        public void RegisterBombHit(bool isLeftHalf)
        {
            if (State != GameState.Playing) return;

            if (Players == PlayersMode.Versus)
            {
                AddScore(-150, isLeftHalf);
                return;
            }

            if (Mode != GameMode.Normal) return;

            if (Shields > 0)
            {
                Shields--;
                OnStatsChanged?.Invoke();
                return;
            }

            Lives--;
            OnStatsChanged?.Invoke();
            if (Lives <= 0)
            {
                TriggerGameOver();
            }
        }

        private void AddScore(int amount, bool isLeftHalf)
        {
            if (Players == PlayersMode.Versus)
            {
                if (isLeftHalf) P1Score = Mathf.Max(0, P1Score + amount);
                else P2Score = Mathf.Max(0, P2Score + amount);
                Level = 1 + (Mathf.Max(P1Score, P2Score) / 1000);
            }
            else
            {
                Score = Mathf.Max(0, Score + amount);
                Level = 1 + (Score / 1000);
            }
            OnStatsChanged?.Invoke();
        }

        private void TriggerGameOver()
        {
            State = GameState.GameOver;
            SlowMoTimer = 0f;
            if (Players != PlayersMode.Versus)
            {
                KitchenAndProfileManager.Instance?.SaveHighScoreIfBest(Score);
            }
            OnStateChanged?.Invoke();
        }
    }
}
