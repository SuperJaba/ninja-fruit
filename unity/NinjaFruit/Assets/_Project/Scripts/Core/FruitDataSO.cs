using UnityEngine;

namespace NinjaFruit.Core
{
    [CreateAssetMenu(fileName = "FruitData", menuName = "NinjaFruit/Fruit Data")]
    public class FruitDataSO : ScriptableObject
    {
        public string fruitId;
        public string displayName;
        public int points = 100;
        public Color juiceColor = Color.red;
        public Sprite wholeSprite;
        public Sprite leftHalfSprite;
        public Sprite rightHalfSprite;
    }
}
