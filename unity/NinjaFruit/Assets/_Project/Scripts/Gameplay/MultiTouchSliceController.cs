using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem.EnhancedTouch;
using Touch = UnityEngine.InputSystem.EnhancedTouch.Touch;

namespace NinjaFruit.Gameplay
{
    public class MultiTouchSliceController : MonoBehaviour
    {
        [SerializeField] private Camera mainCamera;
        [SerializeField] private LayerMask sliceableLayer;
        [SerializeField] private float hitRadius = 0.65f;

        private readonly Dictionary<int, Vector2> _lastPositions = new();

        private void OnEnable()
        {
            EnhancedTouchSupport.Enable();
            if (mainCamera == null) mainCamera = Camera.main;
        }

        private void OnDisable()
        {
            EnhancedTouchSupport.Disable();
        }

        private void Update()
        {
            foreach (var touch in Touch.activeTouches)
            {
                Vector3 worldPos3 = mainCamera.ScreenToWorldPoint(touch.screenPosition);
                Vector2 worldPos = new Vector2(worldPos3.x, worldPos3.y);

                if (touch.phase == UnityEngine.InputSystem.TouchPhase.Began ||
                    touch.phase == UnityEngine.InputSystem.TouchPhase.Moved)
                {
                    CheckSliceAt(worldPos);
                    _lastPositions[touch.finger.index] = worldPos;
                }
                else if (touch.phase == UnityEngine.InputSystem.TouchPhase.Ended ||
                         touch.phase == UnityEngine.InputSystem.TouchPhase.Canceled)
                {
                    _lastPositions.Remove(touch.finger.index);
                }
            }
        }

        private void CheckSliceAt(Vector2 worldPos)
        {
            var hits = Physics2D.OverlapCircleAll(worldPos, hitRadius, sliceableLayer);
            foreach (var hit in hits)
            {
                // Przekazanie trafienia do komponentu owocu / bomby na obiekcie
                hit.SendMessage("OnSliced", worldPos.x < 0f, SendMessageOptions.DontRequireReceiver);
            }
        }
    }
}
