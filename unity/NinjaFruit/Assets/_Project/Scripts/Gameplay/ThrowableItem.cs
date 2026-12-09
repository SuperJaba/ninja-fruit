using UnityEngine;
using NinjaFruit.Core;

namespace NinjaFruit.Gameplay
{
    /// <summary>
    /// Handles arc motion, gravity (respecting Slow-Mo), and slice/bomb interactions for thrown items.
    /// </summary>
    [RequireComponent(typeof(Collider2D))]
    public class ThrowableItem : MonoBehaviour
    {
        [Header("Item Identity")]
        [SerializeField] private FruitDataSO fruitData;
        [SerializeField] private bool isBomb;
        [SerializeField] private bool isBoss;
        [SerializeField] private int bossHitsRequired = 6;
        [SerializeField] private int bossBonusPoints = 300;

        [Header("Ballistics")]
        [SerializeField] private float minLaunchVy = 12.5f;
        [SerializeField] private float maxLaunchVy = 16.0f;
        [SerializeField] private float maxHorizontalSpeed = 2.8f;
        [SerializeField] private float gravity = 15.0f;
        [SerializeField] private float despawnY = -8.5f;

        [Header("Optional VFX")]
        [SerializeField] private ParticleSystem sliceJuicePrefab;

        private Vector2 _velocity;
        private float _spinSpeed;
        private int _bossHitsRemaining;
        private bool _consumed;

        private void Start()
        {
            float vy = Random.Range(minLaunchVy, maxLaunchVy);
            if (isBoss) vy *= 0.88f;

            float vx = transform.position.x < 0f
                ? Random.Range(0.4f, maxHorizontalSpeed)
                : Random.Range(-maxHorizontalSpeed, -0.4f);

            _velocity = new Vector2(vx, vy);
            _spinSpeed = Random.Range(-220f, 220f);
            _bossHitsRemaining = bossHitsRequired;
        }

        private void Update()
        {
            var gm = GameManager.Instance;
            if (gm != null && gm.State != GameState.Playing) return;

            float scale = gm != null ? gm.WorldTimeScale : 1f;
            float dt = Time.deltaTime * scale;

            _velocity.y -= gravity * dt;
            transform.position += (Vector3)(_velocity * dt);
            transform.Rotate(0f, 0f, _spinSpeed * dt);

            if (transform.position.y < despawnY && _velocity.y < 0f)
            {
                Destroy(gameObject);
            }
        }

        public void Configure(FruitDataSO data, bool bomb = false, bool boss = false)
        {
            fruitData = data;
            isBomb = bomb;
            isBoss = boss;
            _bossHitsRemaining = bossHitsRequired;
        }

        public void OnSliced(bool isLeftHalf)
        {
            if (_consumed) return;
            var gm = GameManager.Instance;
            if (gm == null || gm.State != GameState.Playing) return;

            if (isBomb)
            {
                _consumed = true;
                AudioManager.Instance?.PlayBomb();
                gm.RegisterBombHit(isLeftHalf);
                Destroy(gameObject);
                return;
            }

            if (isBoss)
            {
                _bossHitsRemaining--;
                AudioManager.Instance?.PlaySlice();
                SpawnJuiceVfx();
                if (_bossHitsRemaining > 0)
                {
                    transform.localScale *= 0.94f;
                    return;
                }
                _consumed = true;
                gm.RegisterFruitSlice(fruitData != null ? fruitData.fruitId : "watermelon", bossBonusPoints, isLeftHalf);
                Destroy(gameObject);
                return;
            }

            _consumed = true;
            AudioManager.Instance?.PlaySlice();
            SpawnJuiceVfx();
            string id = fruitData != null ? fruitData.fruitId : "apple";
            int pts = fruitData != null ? fruitData.points : 100;
            gm.RegisterFruitSlice(id, pts, isLeftHalf);
            Destroy(gameObject);
        }

        private void SpawnJuiceVfx()
        {
            if (sliceJuicePrefab == null) return;
            var vfx = Instantiate(sliceJuicePrefab, transform.position, Quaternion.identity);
            if (fruitData != null)
            {
                var main = vfx.main;
                main.startColor = fruitData.juiceColor;
            }
            Destroy(vfx.gameObject, 1.5f);
        }
    }
}
