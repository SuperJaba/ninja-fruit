using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.Gameplay
{
    public class FruitSpawner : MonoBehaviour
    {
        [SerializeField] private FruitDataSO[] fruits;
        [SerializeField] private GameObject fruitPrefab;
        [SerializeField] private GameObject bombPrefab;
        [SerializeField] private float warmupSeconds = 5f;

        private float _spawnTimer;
        private float _elapsedPlayTime;
        private float _lastBombTime = -10f;
        private int _lastBossLevel;

        private void Update()
        {
            var gm = GameManager.Instance;
            if (gm == null || gm.State != GameState.Playing) return;

            _elapsedPlayTime += Time.deltaTime;
            _spawnTimer -= Time.deltaTime;

            if (_spawnTimer <= 0f)
            {
                SpawnWave(gm);
                float baseInterval = Mathf.Max(0.68f, 1.45f - (gm.Level - 1) * 0.055f);
                _spawnTimer = baseInterval + Random.Range(0f, 0.35f);
            }
        }

        private void SpawnWave(GameManager gm)
        {
            if (gm.Level % 5 == 0 && _lastBossLevel < gm.Level)
            {
                _lastBossLevel = gm.Level;
                SpawnItem(isBomb: false, isBoss: true);
                return;
            }

            int maxBatch = Mathf.Min(4, 1 + (gm.Level - 1) / 3);
            int count = Random.Range(1, maxBatch + 1);
            bool canSpawnBomb = gm.Mode == GameMode.Normal
                && _elapsedPlayTime >= warmupSeconds
                && (_elapsedPlayTime - _lastBombTime) >= 4f;
            float bombChance = canSpawnBomb
                ? Mathf.Min(0.18f, 0.05f + (gm.Level - 1) * 0.012f)
                : 0f;

            bool spawnedBombInWave = false;
            for (int i = 0; i < count; i++)
            {
                bool spawnBomb = !spawnedBombInWave && Random.value < bombChance;
                if (spawnBomb)
                {
                    spawnedBombInWave = true;
                    _lastBombTime = _elapsedPlayTime;
                }
                SpawnItem(spawnBomb, isBoss: false);
            }
        }

        private void SpawnItem(bool isBomb, bool isBoss)
        {
            var prefab = isBomb ? bombPrefab : fruitPrefab;
            if (prefab == null) return;

            float x = isBoss ? Random.Range(-2f, 2f) : Random.Range(-5.5f, 5.5f);
            Vector3 spawnPos = new Vector3(x, -6f, 0f);
            Instantiate(prefab, spawnPos, Quaternion.identity);
        }
    }
}
