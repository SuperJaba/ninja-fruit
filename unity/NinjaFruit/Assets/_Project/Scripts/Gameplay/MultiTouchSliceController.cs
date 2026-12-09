using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.InputSystem.EnhancedTouch;
using Touch = UnityEngine.InputSystem.EnhancedTouch.Touch;

namespace NinjaFruit.Gameplay
{
    /// <summary>
    /// Handles multi-touch (and Editor/PC mouse) slicing with tapered glowing katana TrailRenderers per finger.
    /// </summary>
    public class MultiTouchSliceController : MonoBehaviour
    {
        [SerializeField] private Camera mainCamera;
        [SerializeField] private LayerMask sliceableLayer;
        [SerializeField] private float hitRadius = 0.65f;

        [Header("Katana Blade Trail")]
        [SerializeField] private float trailTime = 0.16f;
        [SerializeField] private float trailWidth = 0.26f;
        [SerializeField] private Color bladeCoreColor = Color.white;
        [SerializeField] private Color bladeGlowColor = new Color(0f, 0.9f, 1f, 0.85f);
        [SerializeField] private Material trailMaterial;

        private readonly Dictionary<int, Vector2> _lastPositions = new();
        private readonly Dictionary<int, TrailRenderer> _trails = new();
        private const int MouseFingerId = -999;

        private void OnEnable()
        {
            EnhancedTouchSupport.Enable();
            if (mainCamera == null) mainCamera = Camera.main;
        }

        private void OnDisable()
        {
            EnhancedTouchSupport.Disable();
            ClearAllTrails();
        }

        private void Update()
        {
            if (mainCamera == null) mainCamera = Camera.main;
            if (mainCamera == null) return;

            bool hasActiveTouch = false;
            foreach (var touch in Touch.activeTouches)
            {
                hasActiveTouch = true;
                Vector2 worldPos = ScreenToWorld2D(touch.screenPosition);
                int id = touch.finger.index;

                if (touch.phase == UnityEngine.InputSystem.TouchPhase.Began)
                {
                    BeginTrail(id, worldPos);
                    CheckSliceSegment(id, worldPos);
                }
                else if (touch.phase == UnityEngine.InputSystem.TouchPhase.Moved)
                {
                    MoveTrail(id, worldPos);
                    CheckSliceSegment(id, worldPos);
                }
                else if (touch.phase == UnityEngine.InputSystem.TouchPhase.Ended ||
                         touch.phase == UnityEngine.InputSystem.TouchPhase.Canceled)
                {
                    EndTrail(id);
                }
            }

            // Mouse fallback for Unity Editor / Desktop playtesting
            if (!hasActiveTouch && Mouse.current != null)
            {
                Vector2 mouseWorld = ScreenToWorld2D(Mouse.current.position.ReadValue());
                if (Mouse.current.leftButton.wasPressedThisFrame)
                {
                    BeginTrail(MouseFingerId, mouseWorld);
                    CheckSliceSegment(MouseFingerId, mouseWorld);
                }
                else if (Mouse.current.leftButton.isPressed)
                {
                    MoveTrail(MouseFingerId, mouseWorld);
                    CheckSliceSegment(MouseFingerId, mouseWorld);
                }
                else if (Mouse.current.leftButton.wasReleasedThisFrame)
                {
                    EndTrail(MouseFingerId);
                }
            }
        }

        private Vector2 ScreenToWorld2D(Vector2 screenPos)
        {
            Vector3 world = mainCamera.ScreenToWorldPoint(new Vector3(screenPos.x, screenPos.y, -mainCamera.transform.position.z));
            return new Vector2(world.x, world.y);
        }

        private void BeginTrail(int id, Vector2 pos)
        {
            _lastPositions[id] = pos;
            if (!_trails.TryGetValue(id, out var trail) || trail == null)
            {
                var go = new GameObject($"BladeTrail_{id}");
                go.transform.SetParent(transform, false);
                trail = go.AddComponent<TrailRenderer>();
                ConfigureTrail(trail);
                _trails[id] = trail;
            }
            trail.transform.position = pos;
            trail.Clear();
            trail.emitting = true;
        }

        private void MoveTrail(int id, Vector2 pos)
        {
            if (!_trails.TryGetValue(id, out var trail) || trail == null)
            {
                BeginTrail(id, pos);
                return;
            }
            trail.transform.position = pos;
        }

        private void EndTrail(int id)
        {
            _lastPositions.Remove(id);
            if (_trails.TryGetValue(id, out var trail) && trail != null)
            {
                trail.emitting = false;
            }
        }

        private void ClearAllTrails()
        {
            _lastPositions.Clear();
            foreach (var kv in _trails)
            {
                if (kv.Value != null) Destroy(kv.Value.gameObject);
            }
            _trails.Clear();
        }

        private void ConfigureTrail(TrailRenderer trail)
        {
            trail.time = trailTime;
            trail.minVertexDistance = 0.06f;
            trail.numCapVertices = 4;
            trail.numCornerVertices = 4;
            trail.sortingOrder = 25;

            var curve = new AnimationCurve(
                new Keyframe(0f, 1f),
                new Keyframe(0.35f, 0.72f),
                new Keyframe(1f, 0f)
            );
            trail.widthCurve = curve;
            trail.widthMultiplier = trailWidth;

            var grad = new Gradient();
            grad.SetKeys(
                new[]
                {
                    new GradientColorKey(bladeCoreColor, 0f),
                    new GradientColorKey(bladeGlowColor, 0.35f),
                    new GradientColorKey(bladeGlowColor, 1f)
                },
                new[]
                {
                    new GradientAlphaKey(1f, 0f),
                    new GradientAlphaKey(0.85f, 0.45f),
                    new GradientAlphaKey(0f, 1f)
                }
            );
            trail.colorGradient = grad;

            if (trailMaterial != null)
            {
                trail.sharedMaterial = trailMaterial;
            }
            else
            {
                var shader = Shader.Find("Sprites/Default");
                if (shader != null) trail.material = new Material(shader);
            }
        }

        private void CheckSliceSegment(int id, Vector2 worldPos)
        {
            Vector2 prev = _lastPositions.TryGetValue(id, out var p) ? p : worldPos;
            _lastPositions[id] = worldPos;

            float dist = Vector2.Distance(prev, worldPos);
            int steps = Mathf.Max(1, Mathf.CeilToInt(dist / (hitRadius * 0.5f)));
            for (int i = 0; i <= steps; i++)
            {
                Vector2 sample = Vector2.Lerp(prev, worldPos, i / (float)steps);
                var hits = Physics2D.OverlapCircleAll(sample, hitRadius, sliceableLayer);
                foreach (var hit in hits)
                {
                    hit.SendMessage("OnSliced", sample.x < 0f, SendMessageOptions.DontRequireReceiver);
                }
            }
        }
    }
}
