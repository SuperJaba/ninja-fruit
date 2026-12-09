using System;
using UnityEngine;

namespace NinjaFruit.Core
{
    public enum GameState { Start, Playing, Paused, GameOver }
    public enum GameMode { Normal, Kid, Edu }

    public class GameManager : MonoBehaviour
    {
        public static GameManager Instance { get; private set; }

        private const string HighScoreKey = "ninjaFruitHighScore";

        [Header("Rules")]
        [SerializeField] private int maxLives = 3;
        [SerializeField] private float comboWindow = 0.45f;

        public GameState State { get; private set; } = GameState.Start;
        public GameMode Mode { get; private set; } = GameMode.Normal;
        public int Score { get; private set; }
        public int HighScore { get; private set; }
        public int Level { get; private set; } = 1;
        public int Lives { get; private set; }
        public int Shields { get; private set; }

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
            HighScore = PlayerPrefs.GetInt(HighScoreKey, 0);
        }

        private void Update()
        {
            if (State != GameState.Playing) return;

            if (_comboTimer > 0f)
            {
                _comboTimer -= Time.deltaTime;
                if (_comboTimer <= 0f)
                {
                    if (_comboCount >= 2)
                    {
                        AddScore((_comboCount - 1) * 50);
                    }
                    _comboCount = 0;
                }
            }
        }

        public void SetMode(GameMode mode)
        {
            Mode = mode;
            OnStatsChanged?.Invoke();
        }

        public void StartGame()
        {
            Score = 0;
            Level = 1;
            Lives = maxLives;
            Shields = 0;
            _comboCount = 0;
            _comboTimer = 0f;
            _slicedInRound = 0;
            State = GameState.Playing;
            OnStatsChanged?.Invoke();
            OnStateChanged?.Invoke();
        }

        public void ReturnToMainMenu()
        {
            Time.timeScale = 1f;
            State = GameState.Start;
            OnStateChanged?.Invoke();
        }

        public void RegisterFruitSlice(int points)
        {
            if (State != GameState.Playing) return;

            _slicedInRound++;
            _comboCount = _comboTimer > 0f ? _comboCount + 1 : 1;
            _comboTimer = comboWindow;

            if (_slicedInRound % 20 == 0 && Shields < 1)
            {
                Shields = 1;
            }
            else if (_slicedInRound % 10 == 0)
            {
                AddScore(100);
            }

            AddScore(points);
        }

        public void RegisterBombHit()
        {
            if (State != GameState.Playing || Mode != GameMode.Normal) return;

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

        private void AddScore(int amount)
        {
            Score = Mathf.Max(0, Score + amount);
            Level = 1 + (Score / 1000);
            OnStatsChanged?.Invoke();
        }

        private void TriggerGameOver()
        {
            State = GameState.GameOver;
            if (Score > HighScore)
            {
                HighScore = Score;
                PlayerPrefs.SetInt(HighScoreKey, HighScore);
                PlayerPrefs.Save();
            }
            OnStateChanged?.Invoke();
        }
    }
}
